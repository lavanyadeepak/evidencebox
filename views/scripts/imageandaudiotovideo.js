(function () {
    'use strict';
    var el = function (id) { return document.getElementById('iav-' + id); };
    var engine = null, scriptPromise = null, generation = 0, busy = false, outputUrl = null;
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    function status(message) { el('status').textContent = message; }
    function setBusy(value) {
        busy = value;
        el('picture').disabled = el('audio').disabled = value;
        el('create').disabled = value || !el('picture').files.length || !el('audio').files.length;
        el('cancel').hidden = !value;
        el('progress').hidden = !value;
    }
    function clearOutput() {
        el('video').pause();
        el('video').removeAttribute('src');
        el('video').load();
        el('download').removeAttribute('href');
        el('result').hidden = true;
        if (outputUrl) URL.revokeObjectURL(outputUrl);
        outputUrl = null;
    }
    function loadLibrary() {
        if (window.ctLoadFFmpeg) return window.ctLoadFFmpeg();
        if (scriptPromise) return scriptPromise;
        scriptPromise = new Promise(function (resolve, reject) {
            var script = document.createElement('script');
            var timer = setTimeout(function () { finish(new Error('Loading timed out. Please try again.')); }, 60000);
            function finish(error) {
                clearTimeout(timer);
                script.onload = script.onerror = null;
                if (error) { script.remove(); reject(error); } else resolve();
            }
            script.src = '/js/ffmpeg-loader.js?v=1';
            script.onload = function () { finish(); };
            script.onerror = function () { finish(new Error('Could not load the video converter. Check your connection and try again.')); };
            document.head.appendChild(script);
        }).catch(function (error) { scriptPromise = null; throw error; });
        return scriptPromise;
    }
    async function pictureCanvas(file) {
        var url = URL.createObjectURL(file);
        try {
            var picture = new Image();
            picture.src = url;
            try { await picture.decode(); } catch (_) { throw new Error('Could not read this picture. Try a JPG or PNG.'); }
            var scale = Math.min(1, 1920 / Math.max(picture.naturalWidth, picture.naturalHeight));
            var width = Math.max(1, Math.round(picture.naturalWidth * scale));
            var height = Math.max(1, Math.round(picture.naturalHeight * scale));
            var canvas = document.createElement('canvas');
            canvas.width = Math.ceil(width / 2) * 2;
            canvas.height = Math.ceil(height / 2) * 2;
            var ctx = canvas.getContext('2d');
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(picture, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
            return canvas;
        } finally { URL.revokeObjectURL(url); }
    }
    async function pngBytes(canvas) {
        var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, 'image/png'); });
        if (!blob) throw new Error('Could not read this picture.');
        return new Uint8Array(await blob.arrayBuffer());
    }
    function audioDuration(file) {
        return new Promise(function (resolve, reject) {
            var audio = document.createElement('audio'), url = URL.createObjectURL(file);
            var timer = setTimeout(function () { finish(new Error('Could not read the audio duration. Try another file.')); }, 15000);
            function finish(error) {
                clearTimeout(timer);
                var duration = audio.duration;
                audio.onloadedmetadata = audio.onerror = null;
                audio.removeAttribute('src');
                audio.load();
                URL.revokeObjectURL(url);
                if (error) reject(error); else resolve(duration);
            }
            audio.onloadedmetadata = function () {
                finish(!Number.isFinite(audio.duration) || audio.duration <= 0 ? new Error('This file has no readable audio duration.') : null);
            };
            audio.onerror = function () { finish(new Error('Could not read the audio. Try an MP3, WAV, or M4A file.')); };
            audio.preload = 'metadata';
            audio.src = url;
        });
    }
    function stopEngine() {
        if (engine) { try { engine.exit(); } catch (_) {} }
        engine = null;
    }
    // WebCodecs route (Mediabunny): no SharedArrayBuffer, so it also works in Safari, where
    // the cross-origin isolation ffmpeg.wasm needs isn't available. MP3 and AAC audio is
    // copied into the MP4 as it is; other audio is re-encoded. Returns null when this
    // browser has no H.264 encoder, so ffmpeg takes over.
    var MEDIABUNNY = '/js/vendor/mediabunny-1.66.5/mediabunny.min.js';
    var MEDIABUNNY_MP3 = '/js/vendor/mediabunny-1.66.5/mediabunny-mp3-encoder.min.js';
    var FPS = 25, mp3Registered = false;
    var scripts = {};
    function loadScript(url) {
        if (!scripts[url]) {
            scripts[url] = new Promise(function (resolve, reject) {
                var s = document.createElement('script'); s.src = url; s.onload = resolve;
                s.onerror = function () { delete scripts[url]; s.remove(); reject(new Error('Could not load the video converter. Check your connection and try again.')); };
                document.head.appendChild(s);
            });
        }
        return scripts[url];
    }
    async function videoWithMediabunny(canvas, audio, run) {
        if (typeof window.VideoEncoder === 'undefined') return null;
        await loadScript(MEDIABUNNY);
        var M = window.Mediabunny;
        if (!(await M.canEncodeVideo('avc', { width: canvas.width, height: canvas.height, bitrate: M.QUALITY_HIGH }))) return null;
        var input = new M.Input({ source: new M.BlobSource(audio), formats: M.ALL_FORMATS }), output = null;
        try {
            // These errors still let ffmpeg try, where it's available; otherwise they're shown.
            var unreadable = new Error('Could not read the audio. Try an MP3, WAV, or M4A file.'), track;
            try { track = await input.getPrimaryAudioTrack(); } catch (_) { throw unreadable; }
            if (!track) throw unreadable;
            var duration = await track.computeDuration();
            if (!(duration > 0)) throw unreadable;
            var copy = track.codec === 'aac' || track.codec === 'mp3', audioSource, samples = null;
            if (copy) {
                audioSource = new M.EncodedAudioPacketSource(track.codec);
            } else {
                if (!(await track.canDecode())) throw new Error('This browser can\'t read this kind of audio. Try an MP3, WAV, or M4A file.');
                var channels = Math.min(2, await track.getNumberOfChannels()), rate = await track.getSampleRate();
                var codec = await M.getFirstEncodableAudioCodec(['aac'], { numberOfChannels: channels, sampleRate: rate, bitrate: 192000 });
                if (!codec) {
                    await loadScript(MEDIABUNNY_MP3);
                    if (!mp3Registered) { window.MediabunnyMp3Encoder.registerMp3Encoder(); mp3Registered = true; }
                    codec = 'mp3';
                }
                audioSource = new M.AudioSampleSource({ codec: codec, bitrate: 192000 });
                samples = new M.AudioSampleSink(track).samples();
            }
            var videoSource = new M.CanvasSource(canvas, { codec: 'avc', bitrate: M.QUALITY_HIGH, keyFrameInterval: 5 });
            output = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
            output.addVideoTrack(videoSource, { frameRate: FPS });
            output.addAudioTrack(audioSource);
            await output.start();
            // Frames are added alongside the audio so the muxer can interleave the two as it goes.
            var frames = Math.max(1, Math.round(duration * FPS)), frame = 0;
            async function videoUntil(seconds) {
                for (; frame < frames && frame / FPS <= seconds; frame++) await videoSource.add(frame / FPS, 1 / FPS);
                if (run !== generation) throw new Error('cancelled');
                var percent = Math.min(99, Math.round(frame / frames * 100));
                el('progress').value = percent; status('Creating video… ' + percent + '%');
            }
            if (copy) {
                var sink = new M.EncodedPacketSink(track), config = await track.getDecoderConfig(), first = true;
                for await (var packet of sink.packets()) {
                    await audioSource.add(packet, first ? { decoderConfig: config } : undefined);
                    first = false;
                    await videoUntil(packet.timestamp);
                }
            } else {
                for await (var sample of samples) {
                    var t = sample.timestamp;
                    if (sample.numberOfChannels > 2) {
                        // Down to stereo: the AAC and MP3 encoders take at most two channels.
                        var mixed = mixToStereo(sample); sample.close(); sample = mixed;
                    }
                    try { await audioSource.add(sample); } finally { sample.close(); }
                    await videoUntil(t);
                }
            }
            await videoUntil(Infinity);
            videoSource.close(); audioSource.close();
            await output.finalize();
            return new Blob([output.target.buffer], { type: 'video/mp4' });
        } catch (error) {
            if (output && output.state !== 'finalized') { try { await output.cancel(); } catch (_) {} }
            throw error;
        } finally {
            if (input.dispose) input.dispose();
        }
    }
    // 5.1 (L R C LFE Ls Rs) gets the usual downmix; any other layout is spread evenly.
    function mixToStereo(sample) {
        var M = window.Mediabunny, n = sample.numberOfFrames, ch = sample.numberOfChannels;
        var gains = ch === 6 ? [[1, 0], [0, 1], [.707, .707], [0, 0], [.707, 0], [0, .707]] : null;
        var data = new Float32Array(n * 2), plane = new Float32Array(n), norm = ch === 6 ? 1 / 2.414 : 1 / ch;
        for (var c = 0; c < ch; c++) {
            sample.copyTo(plane, { planeIndex: c, format: 'f32-planar' });
            var gl = (gains ? gains[c][0] : 1) * norm, gr = (gains ? gains[c][1] : 1) * norm;
            for (var i = 0; i < n; i++) { data[i] += plane[i] * gl; data[n + i] += plane[i] * gr; }
        }
        return new M.AudioSample({ data: data, format: 'f32-planar', numberOfChannels: 2, sampleRate: sample.sampleRate, timestamp: sample.timestamp });
    }
    async function videoWithFfmpeg(canvas, audio, run) {
        var prepared = await Promise.all([pngBytes(canvas), audioDuration(audio)]);
        if (run !== generation) return null;
        status('Loading video converter… The first load may take a little longer.');
        await loadLibrary();
        if (run !== generation) return null;
        var ffmpeg = (await window.ctLoadFFmpeg()).createFFmpeg({ log: false });
        engine = ffmpeg;
        try {
            await ffmpeg.load();
            if (run !== generation) return null;
            var audioBytes = new Uint8Array(await audio.arrayBuffer());
            if (run !== generation) return null;
            ffmpeg.FS('writeFile', 'picture.png', prepared[0]);
            ffmpeg.FS('writeFile', 'audio.input', audioBytes);
            ffmpeg.setProgress(function (progress) {
                if (run !== generation) return;
                var percent = Math.max(0, Math.min(99, Math.round((progress.time / prepared[1]) * 100)));
                if (Number.isFinite(percent)) { el('progress').value = percent; status('Creating video… ' + percent + '%'); }
            });
            status('Creating video…');
            await ffmpeg.run('-loop', '1', '-framerate', String(FPS), '-i', 'picture.png', '-i', 'audio.input',
                '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'libx264', '-tune', 'stillimage', '-preset', 'ultrafast',
                '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                '-t', String(prepared[1]), '-shortest', '-movflags', '+faststart', 'video.mp4');
            if (run !== generation) return null;
            var data = ffmpeg.FS('readFile', 'video.mp4');
            if (!data.length) throw new Error('The converter produced an empty video.');
            return new Blob([data], { type: 'video/mp4' });
        } finally {
            ['picture.png', 'audio.input', 'video.mp4'].forEach(function (name) { try { ffmpeg.FS('unlink', name); } catch (_) {} });
            try { ffmpeg.exit(); } catch (_) {}
            if (engine === ffmpeg) engine = null;
        }
    }
    async function create() {
        if (busy) return;
        var picture = el('picture').files[0], audio = el('audio').files[0];
        if (!picture || !audio) return;
        clearOutput();
        if (!/\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(picture.name) || !/\.(mp3|wav|m4a|aac|ogg|oga|opus|flac)$/i.test(audio.name)) {
            status('Choose a JPG, PNG, or WebP picture and an MP3, WAV, M4A, AAC, OGG, or FLAC audio file.'); return;
        }
        if (!picture.size || !audio.size) { status('One of your files is empty. Choose another file.'); return; }
        var run = ++generation;
        setBusy(true);
        el('progress').removeAttribute('value');
        status('Reading your files…');
        try {
            var canvas = await pictureCanvas(picture), videoBlob = null, fastError = null;
            if (run !== generation) return;
            try { videoBlob = await videoWithMediabunny(canvas, audio, run); } catch (error) {
                if (run !== generation) return;
                fastError = error;
            }
            if (run !== generation) return;
            if (!videoBlob) {
                el('progress').removeAttribute('value');
                videoBlob = await videoWithFfmpeg(canvas, audio, run);
                if (run !== generation) return;
            }
            if (!videoBlob) {
                if (fastError) throw fastError;
                throw new Error('Video creation is unavailable in this browser. Try a current version of Chrome, Edge, Safari, or Firefox.');
            }
            outputUrl = URL.createObjectURL(videoBlob);
            el('video').src = outputUrl;
            el('download').href = outputUrl;
            el('download').download = picture.name.replace(/\.[^.]+$/, '') + '.mp4';
            if (isIOS) {
                // Safari on iOS ignores the download attribute for blob: URLs and just
                // tries (and fails) to preview the file, so tapping does nothing.
                // Route through a data: URL tagged with an unrecognized MIME type instead,
                // which reliably prompts a save/share sheet.
                var reader = new FileReader();
                reader.onload = function () {
                    if (run !== generation) return;
                    el('download').href = String(reader.result).replace(/^data:[^;]*;/, 'data:attachment/file;');
                };
                reader.readAsDataURL(videoBlob);
            }
            el('result').hidden = false;
            status('Your video is ready. Preview it below or download the MP4.');
        } catch (error) {
            if (run === generation) status('Could not create the video. ' + (error.message || 'Try a smaller picture or a shorter audio file.'));
        } finally {
            if (run === generation) setBusy(false);
        }
    }
    el('create').addEventListener('click', create);
    el('cancel').addEventListener('click', function () { generation++; stopEngine(); setBusy(false); status('Cancelled. You can create another video.'); });
    ['picture', 'audio'].forEach(function (id) {
        el(id).addEventListener('change', function () {
            el(id + '-name').textContent = el(id).files.length ? el(id).files[0].name : '';
            clearOutput(); setBusy(false);
            status(el('create').disabled ? 'Choose a picture and an audio file to begin.' : 'Ready to create your video.');
        });
    });
    window.addEventListener('pagehide', function () { generation++; stopEngine(); clearOutput(); setBusy(false); });
})();
