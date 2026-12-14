// UI strings for JS-generated text; the page's lang attribute picks the set
const LOCALES = {
  es: {
    invalidFiles: "Selecciona archivos de imagen válidos",
    loadFail: "No se pudo cargar la imagen: ",
    noClipImg: "No hay ninguna imagen en el portapapeles",
    pasteFail: "No se pudo pegar. Prueba Ctrl+V o arrastra y suelta",
    processing: "Procesando...",
    download: "Descargar",
    genFail: "No se pudo generar la imagen. Prueba a reducir el tamaño de salida.",
    dlFail: "Error al descargar: ",
    noImgsDl: "No hay imágenes para descargar",
    noImgsCopy: "No hay imágenes para copiar",
    copyFail: "Error al copiar: ",
    defaultName: "imagen-combinada",
  },
  de: {
    invalidFiles: "Bitte gültige Bilddateien auswählen",
    loadFail: "Bild konnte nicht geladen werden: ",
    noClipImg: "Kein Bild in der Zwischenablage gefunden",
    pasteFail: "Einfügen fehlgeschlagen. Versuche Strg+V oder ziehe die Datei hierher",
    processing: "Wird verarbeitet...",
    download: "Herunterladen",
    genFail: "Bild konnte nicht erstellt werden. Verringere die Ausgabegröße.",
    dlFail: "Download fehlgeschlagen: ",
    noImgsDl: "Keine Bilder zum Herunterladen",
    noImgsCopy: "Keine Bilder zum Kopieren",
    copyFail: "Kopieren fehlgeschlagen: ",
    defaultName: "kombiniertes-bild",
  },
  it: {
    invalidFiles: "Seleziona file immagine validi",
    loadFail: "Impossibile caricare l'immagine: ",
    noClipImg: "Nessuna immagine negli appunti",
    pasteFail: "Impossibile incollare. Prova Ctrl+V o trascina il file qui",
    processing: "Elaborazione...",
    download: "Scarica",
    genFail: "Impossibile generare l'immagine. Prova a ridurre la dimensione di uscita.",
    dlFail: "Download non riuscito: ",
    noImgsDl: "Nessuna immagine da scaricare",
    noImgsCopy: "Nessuna immagine da copiare",
    copyFail: "Copia non riuscita: ",
    defaultName: "immagine-combinata",
  },
  fr: {
    invalidFiles: "Veuillez sélectionner des fichiers image valides",
    loadFail: "Impossible de charger l'image : ",
    noClipImg: "Aucune image dans le presse-papiers",
    pasteFail: "Échec du collage. Essayez Ctrl+V ou glissez-déposez",
    processing: "Traitement...",
    download: "Télécharger",
    genFail: "Impossible de générer l'image. Essayez de réduire la taille de sortie.",
    dlFail: "Échec du téléchargement : ",
    noImgsDl: "Aucune image à télécharger",
    noImgsCopy: "Aucune image à copier",
    copyFail: "Échec de la copie : ",
    defaultName: "image-fusionnee",
  },
  pt: {
    invalidFiles: "Selecione arquivos de imagem válidos",
    loadFail: "Não foi possível carregar a imagem: ",
    noClipImg: "Nenhuma imagem na área de transferência",
    pasteFail: "Falha ao colar. Tente Ctrl+V ou arraste e solte",
    processing: "Processando...",
    download: "Baixar",
    genFail: "Não foi possível gerar a imagem. Tente reduzir o tamanho de saída.",
    dlFail: "Falha ao baixar: ",
    noImgsDl: "Nenhuma imagem para baixar",
    noImgsCopy: "Nenhuma imagem para copiar",
    copyFail: "Falha ao copiar: ",
    defaultName: "imagem-combinada",
  },
  id: {
    invalidFiles: "Pilih file gambar yang valid",
    loadFail: "Gagal memuat gambar: ",
    noClipImg: "Tidak ada gambar di clipboard",
    pasteFail: "Gagal menempel. Coba Ctrl+V atau seret dan lepas",
    processing: "Memproses...",
    download: "Unduh",
    genFail: "Gagal membuat gambar. Coba kecilkan ukuran keluaran.",
    dlFail: "Gagal mengunduh: ",
    noImgsDl: "Tidak ada gambar untuk diunduh",
    noImgsCopy: "Tidak ada gambar untuk disalin",
    copyFail: "Gagal menyalin: ",
    defaultName: "gambar-gabungan",
  },
  ja: {
    invalidFiles: "有効な画像ファイルを選択してください",
    loadFail: "画像を読み込めませんでした: ",
    noClipImg: "クリップボードに画像がありません",
    pasteFail: "貼り付けに失敗しました。Ctrl+Vまたはドラッグ&ドロップをお試しください",
    processing: "処理中...",
    download: "ダウンロード",
    genFail: "画像を生成できませんでした。出力サイズを小さくしてみてください。",
    dlFail: "ダウンロードに失敗しました: ",
    noImgsDl: "ダウンロードする画像がありません",
    noImgsCopy: "コピーする画像がありません",
    copyFail: "コピーに失敗しました: ",
    defaultName: "結合画像",
  },
  ru: {
    invalidFiles: "Выберите корректные файлы изображений",
    loadFail: "Не удалось загрузить изображение: ",
    noClipImg: "В буфере обмена нет изображения",
    pasteFail: "Не удалось вставить. Попробуйте Ctrl+V или перетащите файл",
    processing: "Обработка...",
    download: "Скачать",
    genFail: "Не удалось создать изображение. Попробуйте уменьшить размер вывода.",
    dlFail: "Ошибка скачивания: ",
    noImgsDl: "Нет изображений для скачивания",
    noImgsCopy: "Нет изображений для копирования",
    copyFail: "Ошибка копирования: ",
    defaultName: "объединённое-фото",
  },
  en: {
    invalidFiles: "Please select valid image files",
    loadFail: "Failed to load image: ",
    noClipImg: "No image found in clipboard",
    pasteFail: "Failed to paste. Try Ctrl+V or drag and drop",
    processing: "Processing...",
    download: "Download",
    genFail: "Failed to generate image. Try reducing the output size.",
    dlFail: "Failed to download: ",
    noImgsDl: "No images to download",
    noImgsCopy: "No images to copy",
    copyFail: "Failed to copy: ",
    defaultName: "combined-image",
  },
};
const T = LOCALES[document.documentElement.lang] || LOCALES.en;

const themeToggle = document.getElementById("themeToggle"),
  themeToggleMobile = document.getElementById("themeToggleMobile"),
  sunIcon = document.getElementById("sunIcon"),
  moonIcon = document.getElementById("moonIcon"),
  sunIconMobile = document.getElementById("sunIconMobile"),
  moonIconMobile = document.getElementById("moonIconMobile"),
  themeText = document.getElementById("themeText"),
  getTheme = () => {
    const e = localStorage.getItem("theme");
    return (
      e ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
    );
  },
  currentTheme = getTheme();
document.documentElement.setAttribute("data-theme", currentTheme);
const updateThemeUI = (e) => {
    const t = "dark" === e;
    if (sunIcon) sunIcon.hidden = t;
    if (moonIcon) moonIcon.hidden = !t;
    if (sunIconMobile) sunIconMobile.hidden = t;
    if (moonIconMobile) moonIconMobile.hidden = !t;
    if (themeToggle) themeToggle.setAttribute("aria-pressed", t);
    if (themeToggleMobile) themeToggleMobile.setAttribute("aria-pressed", t);
    if (themeText) themeText.textContent = t ? "Light Mode" : "Dark Mode";
  },
  toggleTheme = () => {
    const e =
      "dark" === document.documentElement.getAttribute("data-theme")
        ? "light"
        : "dark";
    document.documentElement.setAttribute("data-theme", e);
    localStorage.setItem("theme", e);
    updateThemeUI(e);
  };
updateThemeUI(currentTheme);
if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
if (themeToggleMobile) themeToggleMobile.addEventListener("click", toggleTheme);
document.querySelectorAll(".j .l").forEach((link) => {
  link.addEventListener("click", () => {
    const toggle = document.getElementById("menuToggle");
    if (toggle) toggle.checked = false;
  });
});
const fileInput = document.getElementById("fileInput"),
  chooseBtn = document.getElementById("chooseBtn"),
  landing = document.getElementById("landing"),
  editor = document.getElementById("editor"),
  canvas = document.getElementById("canvas"),
  ctx = canvas.getContext("2d"),
  downloadBtn = document.getElementById("downloadBtn"),
  offscreenCanvas = document.createElement("canvas"),
  offscreenCtx = offscreenCanvas.getContext("2d");
let images = [],
  layout = "horizontal",
  gridCols = 2,
  spacing = 0,
  borderWidth = 0,
  borderColor = "#000000",
  bgColor = "#ffffff",
  sizeMode = "reduce",
  imageShape = "default",
  alignment = "center",
  cornerRadius = 0,
  maxOutputWidth = 0,
  maxOutputHeight = 0,
  aspectRatio = "free",
  transparentBg = false,
  outerMargin = 0,
  shadowSize = 0,
  exportQuality = 95,
  freeCanvas = { w: 0, h: 0 },
  selFree = -1,
  lastTotalW = 0,
  lastTotalH = 0,
  lastPreviewScale = 1,
  frozenPreviewScale = 0,
  previewZoom = 1,
  canvasScale = 1,
  fullResWidth = 0,
  fullResHeight = 0,
  contentOffsetX = 0,
  contentOffsetY = 0,
  currentCtx = ctx,
  cachedMaxDim = null,
  cachedTargetDims = null,
  cachedEffectiveDims = null,
  cachedEffectiveShape = null;

function invalidateCache() {
  cachedMaxDim = null;
  cachedTargetDims = null;
  cachedEffectiveDims = null;
}

function getAllEffectiveDimensions() {
  if (cachedEffectiveDims !== null && cachedEffectiveShape === imageShape) {
    return cachedEffectiveDims;
  }
  cachedEffectiveDims = images.map(item => {
    const isRotated = item.rotation === 90 || item.rotation === 270;
    let width = isRotated ? item.img.height : item.img.width;
    let height = isRotated ? item.img.width : item.img.height;
    if (imageShape === "square" || imageShape === "circle") {
      const size = Math.min(width, height);
      width = size;
      height = size;
    }
    return { width, height };
  });
  cachedEffectiveShape = imageShape;
  return cachedEffectiveDims;
}
const spacingInput = document.getElementById("spacing"),
  spacingNumberInput = document.getElementById("spacingNumber"),
  borderWidthInput = document.getElementById("borderWidth"),
  borderWidthNumberInput = document.getElementById("borderWidthNumber"),
  gridSizeControl = document.getElementById("gridSizeControl"),
  gridColsInput = document.getElementById("gridCols"),
  gridColsNumberInput = document.getElementById("gridColsNumber"),
  addMoreBtn = document.getElementById("addMoreBtn"),
  addMoreMobile = document.getElementById("addMoreMobile"),
  sizeModeSelect = document.getElementById("sizeMode"),
  imageShapeSelect = document.getElementById("imageShape"),
  alignmentSelect = document.getElementById("alignment"),
  cornerRadiusInput = document.getElementById("cornerRadius"),
  cornerRadiusNumberInput = document.getElementById("cornerRadiusNumber"),
  maxWidthInput = document.getElementById("maxWidth"),
  maxHeightInput = document.getElementById("maxHeight"),
  aspectRatioSelect = document.getElementById("aspectRatio"),
  transparentBgInput = document.getElementById("transparentBg"),
  copyBtn = document.getElementById("copyBtn"),
  undoBtn = document.getElementById("undoBtn"),
  redoBtn = document.getElementById("redoBtn"),
  outerMarginInput = document.getElementById("outerMargin"),
  outerMarginNumberInput = document.getElementById("outerMarginNumber"),
  shadowSizeInput = document.getElementById("shadowSize"),
  shadowSizeNumberInput = document.getElementById("shadowSizeNumber"),
  exportQualityInput = document.getElementById("exportQuality"),
  exportQualityNumberInput = document.getElementById("exportQualityNumber"),
  fileNameInput = document.getElementById("fileName");

// ---------- Undo / redo history ----------
const histU = [],
  histR = [];
function snapshot() {
  return {
    imgs: images.map((o) => ({
      o,
      rotation: o.rotation,
      flipH: o.flipH,
      free: o.free ? { ...o.free } : null,
    })),
    st: {
      layout,
      gridCols,
      spacing,
      borderWidth,
      borderColor,
      bgColor,
      sizeMode,
      imageShape,
      alignment,
      cornerRadius,
      aspectRatio,
      transparentBg,
      outerMargin,
      shadowSize,
    },
    fc: { ...freeCanvas },
  };
}
function pushHist() {
  histU.push(snapshot());
  if (histU.length > 60) histU.shift();
  histR.length = 0;
  updateHistBtns();
}
function applySnap(s) {
  images = s.imgs.map((r) => {
    r.o.rotation = r.rotation;
    r.o.flipH = r.flipH;
    if (r.free) r.o.free = { ...r.free };
    else delete r.o.free;
    return r.o;
  });
  layout = s.st.layout;
  gridCols = s.st.gridCols;
  spacing = s.st.spacing;
  borderWidth = s.st.borderWidth;
  borderColor = s.st.borderColor;
  bgColor = s.st.bgColor;
  sizeMode = s.st.sizeMode;
  imageShape = s.st.imageShape;
  alignment = s.st.alignment;
  cornerRadius = s.st.cornerRadius;
  aspectRatio = s.st.aspectRatio;
  transparentBg = s.st.transparentBg;
  outerMargin = s.st.outerMargin;
  shadowSize = s.st.shadowSize;
  freeCanvas = { ...s.fc };
  selFree = -1;
  pinned = false;
  invalidateCache();
  syncControls();
  if (!images.length) {
    showLanding();
  } else {
    showEditor();
    combineImages();
  }
}
function undo() {
  if (!histU.length) return;
  histR.push(snapshot());
  applySnap(histU.pop());
  updateHistBtns();
}
function redo() {
  if (!histR.length) return;
  histU.push(snapshot());
  applySnap(histR.pop());
  updateHistBtns();
}
function updateHistBtns() {
  if (undoBtn) undoBtn.disabled = !histU.length;
  if (redoBtn) redoBtn.disabled = !histR.length;
}
if (undoBtn) undoBtn.addEventListener("click", undo);
if (redoBtn) redoBtn.addEventListener("click", redo);

// reflect restored state back into every control (after undo/redo)
function syncControls() {
  document
    .querySelectorAll("[data-layout]")
    .forEach((b) => b.classList.toggle("x", b.dataset.layout === layout));
  gridSizeControl.classList.toggle("hidden", layout !== "grid");
  gridColsInput.value = gridCols;
  gridColsNumberInput.value = gridCols;
  spacingInput.value = spacing;
  spacingNumberInput.value = spacing;
  borderWidthInput.value = borderWidth;
  borderWidthNumberInput.value = borderWidth;
  cornerRadiusInput.value = cornerRadius;
  cornerRadiusNumberInput.value = cornerRadius;
  if (outerMarginInput) {
    outerMarginInput.value = outerMargin;
    outerMarginNumberInput.value = outerMargin;
  }
  if (shadowSizeInput) {
    shadowSizeInput.value = shadowSize;
    shadowSizeNumberInput.value = shadowSize;
  }
  document.querySelectorAll(".ctrl-range").forEach(updateRangeFill);
  sizeModeSelect.value = sizeMode;
  imageShapeSelect.value = imageShape;
  alignmentSelect.value = alignment;
  aspectRatioSelect.value = aspectRatio;
  transparentBgInput.checked = transparentBg;
  const bgIn = document.getElementById("bgColorInput"),
    bIn = document.getElementById("borderColorInput"),
    bgSw = document.getElementById("bgSwatch"),
    bSw = document.getElementById("borderSwatch");
  if (bgIn) bgIn.value = bgColor;
  if (bgSw) bgSw.style.background = bgColor;
  if (bIn) bIn.value = borderColor;
  if (bSw) bSw.style.background = borderColor;
  const fmtSel = document.getElementById("downloadFormat");
  const jpegOption = fmtSel.querySelector('option[value="jpeg"]');
  if (jpegOption) jpegOption.disabled = transparentBg;
  if (transparentBg && fmtSel.value === "jpeg") fmtSel.value = "png";
  onLayoutChanged();
}

// free-mode housekeeping shared by the layout switcher, undo and image loading
function onLayoutChanged() {
  const sizeRow = sizeModeSelect.closest(".setting-row");
  const alignRow = alignmentSelect.closest(".setting-row");
  if (sizeRow) sizeRow.classList.toggle("hidden", layout === "free");
  if (alignRow) alignRow.classList.toggle("hidden", layout === "free");
  canvas.style.touchAction = layout === "free" ? "none" : "";
  const ov = document.getElementById("hitOverlay");
  if (ov) ov.classList.toggle("free", layout === "free");
  if (layout === "free") {
    seedFree();
    applyFreeRatio();
  } else {
    selFree = -1;
    pinned = false;
    canvas.style.cursor = "";
  }
}
function afterImagesAdded() {
  invalidateCache();
  if (layout === "free") {
    seedFree();
    applyFreeRatio();
  }
  combineImages();
}

// one history entry per slider/color drag gesture; registered before the
// value handlers below so the snapshot is taken before the state mutates
[
  [spacingInput, spacingNumberInput],
  [borderWidthInput, borderWidthNumberInput],
  [gridColsInput, gridColsNumberInput],
  [cornerRadiusInput, cornerRadiusNumberInput],
  [document.getElementById("borderColorInput")],
  [document.getElementById("bgColorInput")],
].forEach((group) => {
  let g = false;
  group.forEach((el) => {
    if (!el) return;
    el.addEventListener("input", () => {
      if (!g) {
        g = true;
        pushHist();
      }
    });
    el.addEventListener("change", () => (g = false));
  });
});
[sizeModeSelect, imageShapeSelect, alignmentSelect, aspectRatioSelect, transparentBgInput].forEach(
  (el) => el && el.addEventListener("change", () => pushHist())
);
document.querySelectorAll("[data-layout]").forEach((b) =>
  b.addEventListener("click", () => {
    if (layout !== b.dataset.layout) pushHist();
  })
);
if (chooseBtn) {
  chooseBtn.onclick = null;
  chooseBtn.addEventListener("click", () => fileInput.click());
}
if (window.pendingClick) fileInput.click();
if (addMoreBtn) addMoreBtn.addEventListener("click", () => fileInput.click());
if (addMoreMobile) addMoreMobile.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", (e) => {
  if (e.target.files && e.target.files.length > 0) {
    loadImages(Array.from(e.target.files));
  }
  fileInput.value = "";
});
// Auto-trim fully transparent edges (logos exported with padding, stickers,
// screenshots of transparent UIs) so layout and selection hug visible pixels.
function trimTransparent(img) {
  const w = img.naturalWidth,
    h = img.naturalHeight;
  if (!w || !h || w * h > 16777216) return null; // skip huge bitmaps
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.drawImage(img, 0, 0);
  let data;
  try {
    data = x.getImageData(0, 0, w, h).data;
  } catch (err) {
    return null;
  }
  const rowHas = (y) => {
    const o = y * w * 4 + 3;
    for (let i = 0; i < w; i++) if (data[o + i * 4] > 8) return true;
    return false;
  };
  const colHas = (cx) => {
    for (let y = 0; y < h; y++) if (data[(y * w + cx) * 4 + 3] > 8) return true;
    return false;
  };
  let top = 0,
    bot = h - 1,
    left = 0,
    right = w - 1;
  while (top < bot && !rowHas(top)) top++;
  while (bot > top && !rowHas(bot)) bot--;
  while (left < right && !colHas(left)) left++;
  while (right > left && !colHas(right)) right--;
  const tw = right - left + 1,
    th = bot - top + 1;
  if (tw < 8 || th < 8) return null; // fully/mostly transparent — leave as-is
  if (left === 0 && top === 0 && tw === w && th === h) return null; // nothing to trim
  const out = document.createElement("canvas");
  out.width = tw;
  out.height = th;
  out.getContext("2d").drawImage(img, left, top, tw, th, 0, 0, tw, th);
  return out;
}

function loadImages(e) {
  const validFiles = e.filter((e) => e.type.startsWith("image/"));
  if (validFiles.length === 0) return void alert(T.invalidFiles);

  const wasEmpty = images.length === 0;
  if (wasEmpty) showEditor();

  let loadedCount = 0;
  let pendingImages = [];
  let updateScheduled = false;
  let histTaken = false; // one undo step per add action, however the batches land
  const takeHist = () => {
    if (!histTaken) {
      histTaken = true;
      pushHist();
    }
  };

  const scheduleBatchUpdate = () => {
    if (updateScheduled) return;
    updateScheduled = true;
    setTimeout(() => {
      if (pendingImages.length > 0) {
        takeHist();
        images.push(...pendingImages);
        pendingImages = [];
        afterImagesAdded();
      }
      updateScheduled = false;
    }, 100);
  };

  validFiles.forEach((file) => {
    const blobUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const trimmed = trimTransparent(img);
      pendingImages.push({ img: trimmed || img, rotation: 0, flipH: false, blobUrl });
      loadedCount++;
      scheduleBatchUpdate();
      if (loadedCount === validFiles.length && pendingImages.length > 0) {
        takeHist();
        images.push(...pendingImages);
        pendingImages = [];
        afterImagesAdded();
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(blobUrl);
      loadedCount++;
      alert(T.loadFail + file.name);
      if (loadedCount === validFiles.length && pendingImages.length === 0 && images.length === 0) {
        showLanding();
      }
    };
    img.src = blobUrl;
  });
}
function showEditor() {
  landing.style.display = "none";
  editor.classList.add("x");
  editor.classList.add("active");
}
function showLanding() {
  landing.style.display = "flex";
  editor.classList.remove("x", "active");
  clearActive();
  setZoom(1); // a fresh project starts at fit-to-window
}
document.addEventListener("dragenter", (e) => e.preventDefault());
document.addEventListener("dragleave", (e) => e.preventDefault());
document.addEventListener("dragover", (e) => e.preventDefault());
document.addEventListener("drop", (e) => {
  e.preventDefault();
  if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
    loadImages(Array.from(e.dataTransfer.files));
  }
});

document.addEventListener("paste", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  const items = e.clipboardData?.items;
  if (!items) return;
  const imageFiles = [];
  for (const item of items) {
    if (item.type.startsWith("image/")) {
      const file = item.getAsFile();
      if (file) imageFiles.push(file);
    }
  }
  if (imageFiles.length > 0) {
    e.preventDefault();
    loadImages(imageFiles);
  }
});

const pasteLink = document.getElementById("pasteLink");
if (pasteLink) {
  pasteLink.addEventListener("click", async (e) => {
    e.preventDefault();
    try {
      const items = await navigator.clipboard.read();
      const imageFiles = [];
      for (const item of items) {
        for (const type of item.types) {
          if (type.startsWith("image/")) {
            const blob = await item.getType(type);
            imageFiles.push(new File([blob], "pasted-image." + type.split("/")[1], { type }));
            break;
          }
        }
      }
      if (imageFiles.length > 0) {
        loadImages(imageFiles);
      } else {
        alert(T.noClipImg);
      }
    } catch (err) {
      alert(T.pasteFail);
    }
  });
}


function removeImage(idx) {
  pushHist();
  images.splice(idx, 1); // keep the blob URL alive — undo may bring the image back
  selFree = -1;
  pinned = false;
  invalidateCache();
  if (images.length) {
    combineImages();
  } else {
    showLanding();
  }
}

function rotateImage(idx) {
  pushHist();
  images[idx].rotation = (images[idx].rotation + 90) % 360;
  const f = images[idx].free;
  if (f) {
    const cx = f.x + f.w / 2,
      cy = f.y + f.h / 2,
      t = f.w;
    f.w = f.h;
    f.h = t;
    f.x = cx - f.w / 2;
    f.y = cy - f.h / 2;
  }
  invalidateCache();
  combineImages();
}

function flipImage(idx) {
  pushHist();
  images[idx].flipH = !images[idx].flipH;
  invalidateCache();
  combineImages();
}

function duplicateImage(idx) {
  pushHist();
  const o = images[idx];
  const copy = { img: o.img, rotation: o.rotation, flipH: o.flipH, blobUrl: o.blobUrl };
  if (o.free) copy.free = { x: o.free.x + 24, y: o.free.y + 24, w: o.free.w, h: o.free.h };
  images.splice(idx + 1, 0, copy);
  selFree = idx + 1; // keep working with the copy
  pinned = true;
  if (layout === "free") applyFreeRatio();
  invalidateCache();
  combineImages();
}

function moveImage(from, to) {
  pushHist();
  const m = images.splice(from, 1)[0];
  images.splice(to, 0, m);
  selFree = -1;
  pinned = false;
  invalidateCache();
  combineImages();
}

function bringToFront(idx) {
  pushHist();
  const m = images.splice(idx, 1)[0];
  images.push(m); // last in array = drawn on top
  selFree = images.length - 1;
  pinned = true;
  invalidateCache();
  combineImages();
}
document.querySelectorAll("[data-layout]").forEach((e) => {
  e.addEventListener("click", () => {
    document.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.classList.remove("x", "active");
    });
    e.classList.add("x", "active");
    layout = e.dataset.layout;
    gridSizeControl.classList.toggle("hidden", "grid" !== layout);
    onLayoutChanged();
    combineImages();
  });
});
let rafId = null;
function scheduleUpdate() {
  rafId ||
    (rafId = requestAnimationFrame(() => {
      (combineImages(), (rafId = null));
    }));
}
function updateRangeFill(input) {
  const min = parseFloat(input.min) || 0;
  const max = parseFloat(input.max) || 100;
  const val = parseFloat(input.value) || 0;
  const pct = ((val - min) / (max - min)) * 100;
  input.style.background = `linear-gradient(to right, var(--accent) ${pct}%, var(--border) ${pct}%)`;
}
document.querySelectorAll('.ctrl-range').forEach(r => {
  updateRangeFill(r);
  r.addEventListener('input', () => updateRangeFill(r));
});
(gridColsInput.addEventListener("input", (e) => {
  ((gridCols = parseInt(e.target.value)),
    (gridColsNumberInput.value = gridCols),
    scheduleUpdate());
}),
  gridColsNumberInput.addEventListener("input", (e) => {
    const t = parseInt(e.target.value) || 2;
    ((gridCols = Math.max(2, Math.min(5, t))),
      (gridColsInput.value = gridCols),
      (gridColsNumberInput.value = gridCols),
      scheduleUpdate());
  }),
  spacingInput.addEventListener("input", (e) => {
    ((spacing = parseFloat(e.target.value)),
      (spacingNumberInput.value = spacing),
      scheduleUpdate());
  }),
  spacingNumberInput.addEventListener("input", (e) => {
    const t = parseFloat(e.target.value) || 0;
    ((spacing = Math.max(0, Math.min(20, t))),
      (spacingInput.value = spacing),
      (spacingNumberInput.value = spacing),
      scheduleUpdate());
  }),
  borderWidthInput.addEventListener("input", (e) => {
    ((borderWidth = parseFloat(e.target.value)),
      (borderWidthNumberInput.value = borderWidth),
      scheduleUpdate());
  }),
  borderWidthNumberInput.addEventListener("input", (e) => {
    const t = parseFloat(e.target.value) || 0;
    ((borderWidth = Math.max(0, Math.min(5, t))),
      (borderWidthInput.value = borderWidth),
      (borderWidthNumberInput.value = borderWidth),
      scheduleUpdate());
  }),
  cornerRadiusInput.addEventListener("input", (e) => {
    cornerRadius = parseFloat(e.target.value);
    cornerRadiusNumberInput.value = cornerRadius;
    scheduleUpdate();
  }),
  cornerRadiusNumberInput.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value) || 0;
    cornerRadius = Math.max(0, Math.min(50, val));
    cornerRadiusInput.value = cornerRadius;
    cornerRadiusNumberInput.value = cornerRadius;
    scheduleUpdate();
  }),
  maxWidthInput.addEventListener("input", (e) => {
    maxOutputWidth = parseInt(e.target.value) || 0;
    scheduleUpdate();
  }),
  maxHeightInput.addEventListener("input", (e) => {
    maxOutputHeight = parseInt(e.target.value) || 0;
    scheduleUpdate();
  }),
  aspectRatioSelect.addEventListener("change", (e) => {
    aspectRatio = e.target.value;
    if (layout === "free") applyFreeRatio(true);
    scheduleUpdate();
  }),
  transparentBgInput.addEventListener("change", (e) => {
    transparentBg = e.target.checked;
    const formatSelect = document.getElementById("downloadFormat");
    if (transparentBg) {
      if (formatSelect.value === "jpeg") {
        formatSelect.value = "png";
      }
      const jpegOption = formatSelect.querySelector('option[value="jpeg"]');
      if (jpegOption) jpegOption.disabled = true;
    } else {
      const jpegOption = formatSelect.querySelector('option[value="jpeg"]');
      if (jpegOption) jpegOption.disabled = false;
    }
    combineImages();
  }));
const borderColorInput = document.getElementById("borderColorInput"),
  bgColorInput = document.getElementById("bgColorInput"),
  borderSwatch = document.getElementById("borderSwatch"),
  bgSwatch = document.getElementById("bgSwatch");
if (bgSwatch) bgSwatch.style.background = bgSwatch.dataset.color || "#ffffff";
if (borderSwatch) borderSwatch.style.background = borderSwatch.dataset.color || "#000000";
// Native color inputs everywhere — undo/redo keeps them in sync, no CDN dependency.
borderColorInput.addEventListener("input", (e) => {
  borderColor = e.target.value;
  if (borderSwatch) borderSwatch.style.background = borderColor;
  scheduleUpdate();
});
bgColorInput.addEventListener("input", (e) => {
  bgColor = e.target.value;
  if (bgSwatch) bgSwatch.style.background = bgColor;
  scheduleUpdate();
});
function drawBorder(x, y, w, h, borderPx) {
  if (borderWidth <= 0 && shadowSize <= 0) return;
  currentCtx.save();
  if (shadowSize > 0) {
    // shadow params are in device space, so scale by the current canvas scale
    const s = (shadowSize / 100) * getMaxDim() * canvasScale;
    currentCtx.shadowColor = "rgba(0,0,0,0.4)";
    currentCtx.shadowBlur = s;
    currentCtx.shadowOffsetY = s * 0.35;
  }
  currentCtx.fillStyle = borderWidth > 0 ? borderColor : "#808080";

  if (imageShape === "circle") {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const radius = Math.min(w, h) / 2 + borderPx;
    currentCtx.beginPath();
    currentCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    currentCtx.closePath();
    currentCtx.fill();
  } else if (cornerRadius > 0) {
    const radius = (cornerRadius / 100) * Math.min(w, h);
    const outerRadius = radius + borderPx;
    roundedRectPath(
      x - borderPx,
      y - borderPx,
      w + 2 * borderPx,
      h + 2 * borderPx,
      outerRadius,
    );
    currentCtx.fill();
  } else {
    currentCtx.fillRect(
      x - borderPx,
      y - borderPx,
      w + 2 * borderPx,
      h + 2 * borderPx,
    );
  }
  currentCtx.restore();
}

const getMaxDim = () => {
  if (cachedMaxDim !== null) return cachedMaxDim;
  const dims = getAllEffectiveDimensions();
  cachedMaxDim = 0;
  for (let i = 0; i < dims.length; i++) {
    const m = Math.max(dims[i].width, dims[i].height);
    if (m > cachedMaxDim) cachedMaxDim = m;
  }
  return cachedMaxDim;
};
const getDrawParams = () => {
  const m = getMaxDim(), s = canvasScale;
  return { scale: s, borderPx: Math.round((borderWidth / 100) * m) * s, spacingPx: Math.round((spacing / 100) * m) * s, ...getTargetDimensions() };
};
const getCurrentCanvasWidth = () => currentCtx === ctx ? canvas.width : offscreenCanvas.width;
const getCurrentCanvasHeight = () => currentCtx === ctx ? canvas.height : offscreenCanvas.height;

function roundedRectPath(x, y, w, h, r) {
  currentCtx.beginPath();
  currentCtx.moveTo(x + r, y);
  currentCtx.lineTo(x + w - r, y);
  currentCtx.quadraticCurveTo(x + w, y, x + w, y + r);
  currentCtx.lineTo(x + w, y + h - r);
  currentCtx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  currentCtx.lineTo(x + r, y + h);
  currentCtx.quadraticCurveTo(x, y + h, x, y + h - r);
  currentCtx.lineTo(x, y + r);
  currentCtx.quadraticCurveTo(x, y, x + r, y);
  currentCtx.closePath();
}

function drawTransformedImage(item, dx, dy, dw, dh, sx, sy, sw, sh) {
  // record preview rects (device px) so the hit overlay can mirror them
  if (currentCtx === ctx) viewItems.push({ x: dx, y: dy, w: dw, h: dh });
  currentCtx.save();

  const cx = dx + dw / 2;
  const cy = dy + dh / 2;

  if (imageShape === "circle") {
    currentCtx.beginPath();
    currentCtx.arc(cx, cy, Math.min(dw, dh) / 2, 0, Math.PI * 2);
    currentCtx.closePath();
    currentCtx.clip();
  } else if (cornerRadius > 0) {
    const radius = (cornerRadius / 100) * Math.min(dw, dh);
    roundedRectPath(dx, dy, dw, dh, radius);
    currentCtx.clip();
  }

  currentCtx.translate(cx, cy);

  if (item.rotation) {
    currentCtx.rotate((item.rotation * Math.PI) / 180);
  }

  if (item.flipH) {
    currentCtx.scale(-1, 1);
  }

  const isRotated = item.rotation === 90 || item.rotation === 270;
  const finalW = isRotated ? dh : dw;
  const finalH = isRotated ? dw : dh;

  let srcX = sx,
    srcY = sy,
    srcW = sw,
    srcH = sh;
  if (
    sx === undefined &&
    (imageShape === "square" || imageShape === "circle")
  ) {
    const imgW = item.img.width;
    const imgH = item.img.height;
    const cropSize = Math.min(imgW, imgH);
    srcX = (imgW - cropSize) / 2;
    srcY = (imgH - cropSize) / 2;
    srcW = cropSize;
    srcH = cropSize;
  }

  if (srcX !== undefined) {
    currentCtx.drawImage(
      item.img,
      srcX,
      srcY,
      srcW,
      srcH,
      -finalW / 2,
      -finalH / 2,
      finalW,
      finalH,
    );
  } else {
    currentCtx.drawImage(item.img, -finalW / 2, -finalH / 2, finalW, finalH);
  }

  currentCtx.restore();
}

function getTargetDimensions() {
  if (cachedTargetDims !== null && cachedTargetDims.sizeMode === sizeMode && cachedTargetDims.imageShape === imageShape) {
    return { targetWidth: cachedTargetDims.targetWidth, targetHeight: cachedTargetDims.targetHeight };
  }
  let targetWidth, targetHeight;
  if (sizeMode === "original") {
    targetWidth = null;
    targetHeight = null;
  } else {
    const dims = getAllEffectiveDimensions();
    let minW = Infinity, minH = Infinity, maxW = 0, maxH = 0;
    for (let i = 0; i < dims.length; i++) {
      const d = dims[i];
      if (d.width < minW) minW = d.width;
      if (d.height < minH) minH = d.height;
      if (d.width > maxW) maxW = d.width;
      if (d.height > maxH) maxH = d.height;
    }
    if (sizeMode === "magnify") {
      targetWidth = maxW;
      targetHeight = maxH;
    } else {
      targetWidth = minW;
      targetHeight = minH;
    }
  }
  cachedTargetDims = { targetWidth, targetHeight, sizeMode, imageShape };
  return { targetWidth, targetHeight };
}

function calculateCanvasDimensions() {
  if (layout === "free") {
    seedFree();
    const padPx = Math.round((outerMargin / 100) * getMaxDim());
    const contentWidth = Math.max(1, freeCanvas.w);
    const contentHeight = Math.max(1, freeCanvas.h);
    const totalWidth = contentWidth + 2 * padPx;
    const totalHeight = contentHeight + 2 * padPx;
    let maxDimScale = 1;
    if (maxOutputWidth > 0 && totalWidth > maxOutputWidth)
      maxDimScale = Math.min(maxDimScale, maxOutputWidth / totalWidth);
    if (maxOutputHeight > 0 && totalHeight > maxOutputHeight)
      maxDimScale = Math.min(maxDimScale, maxOutputHeight / totalHeight);
    const fullScale = Math.min(maxDimScale, 8000 / totalWidth, 8000 / totalHeight);
    return { totalWidth, totalHeight, contentWidth, contentHeight, fullScale };
  }
  const { targetWidth, targetHeight } = getTargetDimensions();
  const maxDim = getMaxDim();
  const spacingPx = Math.round((spacing / 100) * maxDim);
  const borderPx = Math.round((borderWidth / 100) * maxDim);
  const dims = getAllEffectiveDimensions();
  const n = dims.length;
  const border2 = 2 * borderPx;

  let totalWidth, totalHeight;

  if (layout === "horizontal") {
    const gaps = spacingPx * (n - 1);
    let totalW = gaps;

    if (sizeMode === "original") {
      let maxH = 0;
      for (let i = 0; i < n; i++) {
        const dim = dims[i];
        const h = dim.height + border2;
        if (h > maxH) maxH = h;
        totalW += dim.width + border2;
      }
      totalWidth = totalW;
      totalHeight = maxH;
    } else {
      if (sizeMode === "crop") {
        totalW += n * (targetWidth + border2);
      } else {
        for (let i = 0; i < n; i++) {
          const dim = dims[i];
          totalW += dim.width * (targetHeight / dim.height) + border2;
        }
      }
      totalWidth = totalW;
      totalHeight = targetHeight + border2;
    }
  } else if (layout === "vertical") {
    const gaps = spacingPx * (n - 1);
    let totalH = gaps;

    if (sizeMode === "original") {
      let maxW = 0;
      for (let i = 0; i < n; i++) {
        const dim = dims[i];
        const w = dim.width + border2;
        if (w > maxW) maxW = w;
        totalH += dim.height + border2;
      }
      totalWidth = maxW;
      totalHeight = totalH;
    } else {
      if (sizeMode === "crop") {
        totalH += n * (targetHeight + border2);
      } else {
        for (let i = 0; i < n; i++) {
          const dim = dims[i];
          totalH += dim.height * (targetWidth / dim.width) + border2;
        }
      }
      totalWidth = targetWidth + border2;
      totalHeight = totalH;
    }
  } else {
    const cols = gridCols;
    const rows = Math.ceil(n / cols);
    let cellW, cellH;

    if (sizeMode === "original") {
      cellW = 0;
      cellH = 0;
      for (let i = 0; i < n; i++) {
        if (dims[i].width > cellW) cellW = dims[i].width;
        if (dims[i].height > cellH) cellH = dims[i].height;
      }
    } else {
      cellW = targetWidth;
      cellH = targetHeight;
    }
    totalWidth = cellW * cols + spacingPx * (cols - 1) + border2 * cols;
    totalHeight = cellH * rows + spacingPx * (rows - 1) + border2 * rows;
  }

  let contentWidth = totalWidth;
  let contentHeight = totalHeight;

  // outer margin: pad the canvas around the content (centering handles the rest)
  const marginPx = Math.round((outerMargin / 100) * maxDim);
  totalWidth += 2 * marginPx;
  totalHeight += 2 * marginPx;

  if (aspectRatio !== "free") {
    const [ratioW, ratioH] = aspectRatio.split(":").map(Number);
    const targetAspect = ratioW / ratioH;
    const currentAspect = totalWidth / totalHeight;
    if (currentAspect > targetAspect) {
      totalHeight = totalWidth / targetAspect;
    } else {
      totalWidth = totalHeight * targetAspect;
    }
  }

  let maxDimScale = 1;
  if (maxOutputWidth > 0 && totalWidth > maxOutputWidth) {
    maxDimScale = Math.min(maxDimScale, maxOutputWidth / totalWidth);
  }
  if (maxOutputHeight > 0 && totalHeight > maxOutputHeight) {
    maxDimScale = Math.min(maxDimScale, maxOutputHeight / totalHeight);
  }

  const fullScale = Math.min(maxDimScale, 8000 / totalWidth, 8000 / totalHeight);

  return { totalWidth, totalHeight, contentWidth, contentHeight, fullScale };
}
function combineImages() {
  if (images.length === 0) return;

  const { totalWidth, totalHeight, contentWidth, contentHeight, fullScale } = calculateCanvasDimensions();
  fullResWidth = totalWidth * fullScale;
  fullResHeight = totalHeight * fullScale;

  contentOffsetX = (totalWidth - contentWidth) / 2;
  contentOffsetY = (totalHeight - contentHeight) / 2;

  // measure the real preview area so "Fit" (100%) actually fits it
  let maxW, maxH;
  const gEl = document.querySelector(".G");
  const hEl = document.querySelector(".H");
  const psEl = document.querySelector(".previewScroll");
  if (window.innerWidth <= 968) {
    maxW =
      hEl && hEl.clientWidth ? hEl.clientWidth - 28 : window.innerWidth - 56;
    maxH = window.innerHeight - 56 - 280;
  } else {
    // .G (the flex cell) and .previewScroll heights are layout-stable, so
    // measuring them doesn't feed back into the canvas size
    maxW =
      gEl && gEl.clientWidth ? gEl.clientWidth - 46 : window.innerWidth - 494;
    maxH =
      psEl && psEl.clientHeight
        ? psEl.clientHeight - 4
        : window.innerHeight - 216;
  }
  maxW = Math.max(120, maxW);
  maxH = Math.max(120, maxH);

  let previewScale =
    frozenPreviewScale ||
    Math.min(maxW / fullResWidth, maxH / fullResHeight, 1) * previewZoom;
  // keep the preview canvas within safe bitmap limits when zoomed in
  const capPx = 8192 / Math.min(window.devicePixelRatio || 1, 2);
  if (fullResWidth * previewScale > capPx) previewScale = capPx / fullResWidth;
  if (fullResHeight * previewScale > capPx) previewScale = capPx / fullResHeight;
  lastPreviewScale = previewScale;
  lastTotalW = totalWidth;
  lastTotalH = totalHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const previewWidth = Math.round(fullResWidth * previewScale * dpr);
  const previewHeight = Math.round(fullResHeight * previewScale * dpr);

  canvasScale = fullScale * previewScale * dpr;

  canvas.width = previewWidth;
  canvas.height = previewHeight;

  canvas.style.width = (previewWidth / dpr) + "px";
  canvas.style.height = (previewHeight / dpr) + "px";

  currentCtx = ctx;

  if (transparentBg) {
    currentCtx.clearRect(0, 0, canvas.width, canvas.height);
  } else {
    currentCtx.fillStyle = bgColor;
    currentCtx.fillRect(0, 0, canvas.width, canvas.height);
  }

  viewItems.length = 0;
  if (layout === "horizontal") drawHorizontal();
  else if (layout === "vertical") drawVertical();
  else if (layout === "free") drawFree();
  else drawGrid();
  buildOverlay();
}

function renderFullResolution() {
  if (images.length === 0) return null;

  offscreenCanvas.width = fullResWidth;
  offscreenCanvas.height = fullResHeight;

  const { fullScale } = calculateCanvasDimensions();
  canvasScale = fullScale;

  currentCtx = offscreenCtx;

  if (transparentBg) {
    currentCtx.clearRect(0, 0, offscreenCanvas.width, offscreenCanvas.height);
  } else {
    currentCtx.fillStyle = bgColor;
    currentCtx.fillRect(0, 0, offscreenCanvas.width, offscreenCanvas.height);
  }

  if (layout === "horizontal") drawHorizontal();
  else if (layout === "vertical") drawVertical();
  else if (layout === "free") drawFree();
  else drawGrid();

  currentCtx = ctx;

  return offscreenCanvas;
}
function drawHorizontal() {
  const { targetWidth, targetHeight, scale, borderPx, spacingPx } = getDrawParams();
  const dims = getAllEffectiveDimensions();
  const n = images.length;
  const canvasH = getCurrentCanvasHeight();
  const border2 = 2 * borderPx;
  const offsetX = contentOffsetX * scale;
  const offsetY = contentOffsetY * scale;

  const contentH = canvasH - 2 * offsetY;
  const calcYPos = (drawH) => {
    if (alignment === "start") return offsetY + borderPx;
    if (alignment === "end") return offsetY + contentH - drawH - borderPx;
    return offsetY + (contentH - drawH) / 2;
  };

  let xPos = offsetX;
  for (let idx = 0; idx < n; idx++) {
    const item = images[idx];
    const dim = dims[idx];
    let drawW, drawH, yPos;

    if (sizeMode === "original") {
      drawW = dim.width * scale;
      drawH = dim.height * scale;
      yPos = calcYPos(drawH);
    } else if (sizeMode === "crop") {
      drawW = targetWidth * scale;
      drawH = targetHeight * scale;
      yPos = calcYPos(drawH);

      drawBorder(xPos + borderPx, yPos, drawW, drawH, borderPx);
      const isRot = item.rotation === 90 || item.rotation === 270;
      const sampleW = isRot ? targetHeight : targetWidth;
      const sampleH = isRot ? targetWidth : targetHeight;
      const sx = (item.img.width - sampleW) / 2;
      const sy = (item.img.height - sampleH) / 2;
      drawTransformedImage(
        item,
        xPos + borderPx,
        yPos,
        drawW,
        drawH,
        Math.max(0, sx),
        Math.max(0, sy),
        Math.min(item.img.width, sampleW),
        Math.min(item.img.height, sampleH),
      );
      xPos += drawW + border2 + (idx < n - 1 ? spacingPx : 0);
      continue;
    } else {
      const ratio = targetHeight / dim.height;
      drawW = dim.width * ratio * scale;
      drawH = targetHeight * scale;
      yPos = calcYPos(drawH);
    }

    drawBorder(xPos + borderPx, yPos, drawW, drawH, borderPx);
    drawTransformedImage(item, xPos + borderPx, yPos, drawW, drawH);
    xPos += drawW + border2 + (idx < n - 1 ? spacingPx : 0);
  }
}
function drawVertical() {
  const { targetWidth, targetHeight, scale, borderPx, spacingPx } = getDrawParams();
  const dims = getAllEffectiveDimensions();
  const n = images.length;
  const canvasW = getCurrentCanvasWidth();
  const border2 = 2 * borderPx;
  const offsetX = contentOffsetX * scale;
  const offsetY = contentOffsetY * scale;

  const contentW = canvasW - 2 * offsetX;
  const calcXPos = (drawW) => {
    if (alignment === "start") return offsetX + borderPx;
    if (alignment === "end") return offsetX + contentW - drawW - borderPx;
    return offsetX + (contentW - drawW) / 2;
  };

  let yPos = offsetY;
  for (let idx = 0; idx < n; idx++) {
    const item = images[idx];
    const dim = dims[idx];
    let drawW, drawH, xPos;

    if (sizeMode === "original") {
      drawW = dim.width * scale;
      drawH = dim.height * scale;
      xPos = calcXPos(drawW);
    } else if (sizeMode === "crop") {
      drawW = targetWidth * scale;
      drawH = targetHeight * scale;
      xPos = calcXPos(drawW);

      drawBorder(xPos, yPos + borderPx, drawW, drawH, borderPx);
      const isRot = item.rotation === 90 || item.rotation === 270;
      const sampleW = isRot ? targetHeight : targetWidth;
      const sampleH = isRot ? targetWidth : targetHeight;
      const sx = (item.img.width - sampleW) / 2;
      const sy = (item.img.height - sampleH) / 2;
      drawTransformedImage(
        item,
        xPos,
        yPos + borderPx,
        drawW,
        drawH,
        Math.max(0, sx),
        Math.max(0, sy),
        Math.min(item.img.width, sampleW),
        Math.min(item.img.height, sampleH),
      );
      yPos += drawH + border2 + (idx < n - 1 ? spacingPx : 0);
      continue;
    } else {
      const ratio = targetWidth / dim.width;
      drawW = targetWidth * scale;
      drawH = dim.height * ratio * scale;
      xPos = calcXPos(drawW);
    }

    drawBorder(xPos, yPos + borderPx, drawW, drawH, borderPx);
    drawTransformedImage(item, xPos, yPos + borderPx, drawW, drawH);
    yPos += drawH + border2 + (idx < n - 1 ? spacingPx : 0);
  }
}
function drawGrid() {
  const { targetWidth, targetHeight, scale, borderPx, spacingPx } = getDrawParams();
  const dims = getAllEffectiveDimensions();
  const n = images.length;
  const cols = gridCols;
  const rows = Math.ceil(n / cols);
  const canvasW = getCurrentCanvasWidth();
  const canvasH = getCurrentCanvasHeight();
  const border2 = 2 * borderPx;
  const offsetX = contentOffsetX * scale;
  const offsetY = contentOffsetY * scale;
  const contentW = canvasW - 2 * offsetX;
  const contentH = canvasH - 2 * offsetY;
  const cellW = (contentW - spacingPx * (cols - 1) - border2 * cols) / cols;
  const cellH = (contentH - spacingPx * (rows - 1) - border2 * rows) / rows;
  const cellStepX = cellW + spacingPx + border2;
  const cellStepY = cellH + spacingPx + border2;
  const targetAspect = targetWidth / targetHeight;
  const cellAspect = cellW / cellH;

  for (let idx = 0; idx < n; idx++) {
    const item = images[idx];
    const dim = dims[idx];
    const col = idx % cols;
    const row = (idx / cols) | 0;
    const cellX = offsetX + col * cellStepX;
    const cellY = offsetY + row * cellStepY;

    let drawW, drawH, drawX, drawY;

    if (sizeMode === "original") {
      const aspect = dim.width / dim.height;
      if (aspect > cellAspect) {
        drawW = Math.min(cellW, dim.width * scale);
        drawH = drawW / aspect;
      } else {
        drawH = Math.min(cellH, dim.height * scale);
        drawW = drawH * aspect;
      }
    } else if (sizeMode === "crop") {
      drawW = Math.min(cellW, targetWidth * scale);
      drawH = Math.min(cellH, targetHeight * scale);

      if (alignment === "start") {
        drawX = cellX + borderPx;
        drawY = cellY + borderPx;
      } else if (alignment === "end") {
        drawX = cellX + (cellW - drawW) + borderPx;
        drawY = cellY + (cellH - drawH) + borderPx;
      } else {
        drawX = cellX + (cellW - drawW) / 2 + borderPx;
        drawY = cellY + (cellH - drawH) / 2 + borderPx;
      }

      drawBorder(drawX, drawY, drawW, drawH, borderPx);
      const isRot = item.rotation === 90 || item.rotation === 270;
      const sampleW = isRot ? targetHeight : targetWidth;
      const sampleH = isRot ? targetWidth : targetHeight;
      const sx = (item.img.width - sampleW) / 2;
      const sy = (item.img.height - sampleH) / 2;
      drawTransformedImage(
        item, drawX, drawY, drawW, drawH,
        Math.max(0, sx), Math.max(0, sy),
        Math.min(item.img.width, sampleW),
        Math.min(item.img.height, sampleH),
      );
      continue;
    } else {
      const aspect = dim.width / dim.height;
      if (aspect > targetAspect) {
        drawW = Math.min(cellW, targetWidth * scale);
        drawH = drawW / aspect;
      } else {
        drawH = Math.min(cellH, targetHeight * scale);
        drawW = drawH * aspect;
      }
    }

    if (alignment === "start") {
      drawX = cellX + borderPx;
      drawY = cellY + borderPx;
    } else if (alignment === "end") {
      drawX = cellX + (cellW - drawW) + borderPx;
      drawY = cellY + (cellH - drawH) + borderPx;
    } else {
      drawX = cellX + (cellW - drawW) / 2 + borderPx;
      drawY = cellY + (cellH - drawH) / 2 + borderPx;
    }

    drawBorder(drawX, drawY, drawW, drawH, borderPx);
    drawTransformedImage(item, drawX, drawY, drawW, drawH);
  }
}
(sizeModeSelect.addEventListener("change", (e) => {
  sizeMode = e.target.value;
  invalidateCache();
  combineImages();
}),
  imageShapeSelect.addEventListener("change", (e) => {
    imageShape = e.target.value;
    invalidateCache();
    combineImages();
  }),
  alignmentSelect.addEventListener("change", (e) => {
    alignment = e.target.value;
    combineImages();
  }),
  downloadBtn.addEventListener("click", async () => {
    if (0 !== images.length)
      try {
        ((downloadBtn.disabled = !0),
          (downloadBtn.textContent = T.processing));

        const fullResCanvas = renderFullResolution();

        const e = document.getElementById("downloadFormat").value;
        let t, a, n;
        ("png" === e
          ? ((t = "image/png"), (a = "png"), (n = void 0))
          : "webp" === e
            ? ((t = "image/webp"), (a = "webp"), (n = exportQuality / 100))
            : ((t = "image/jpeg"), (a = "jpg"), (n = exportQuality / 100)),
          fullResCanvas.toBlob(
            (blob) => {
              if (!blob) {
                alert(T.genFail);
                downloadBtn.disabled = false;
                downloadBtn.textContent = T.download;
                return;
              }
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              const fname =
                (fileNameInput &&
                  fileNameInput.value.trim().replace(/[\\/:*?"<>|]/g, "")) ||
                T.defaultName;
              link.download = `${fname}.${a}`;
              link.href = url;
              link.click();
              setTimeout(() => URL.revokeObjectURL(url), 100);
              downloadBtn.disabled = false;
              downloadBtn.textContent = T.download;
            },
            t,
            n,
          ));
      } catch (e) {
        (console.error("Download failed:", e),
          alert(T.dlFail + e.message),
          (downloadBtn.disabled = !1),
          (downloadBtn.textContent = T.download));
      }
    else alert(T.noImgsDl);
  }),
  window.addEventListener("resize", (() => {
    let resizeTimer = null;
    let lastW = window.innerWidth;
    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const wChanged = window.innerWidth !== lastW;
        lastW = window.innerWidth;
        // Height-only resizes on touch devices are the URL bar collapsing
        // while scrolling — re-rendering on those makes the canvas flicker.
        if (!wChanged && window.matchMedia("(pointer: coarse)").matches) return;
        if (images.length > 0) combineImages();
      }, 100);
    };
  })()),
  copyBtn.addEventListener("click", async () => {
    if (images.length === 0) {
      alert(T.noImgsCopy);
      return;
    }
    try {
      copyBtn.disabled = true;

      const fullResCanvas = renderFullResolution();

      const blob = await new Promise((resolve) =>
        fullResCanvas.toBlob(resolve, "image/png"),
      );
      if (!blob) throw new Error("Failed to generate image");
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);

      copyBtn.innerHTML = COPY_DONE_ICON;
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.innerHTML = COPY_ICON;
        copyBtn.classList.remove("copied");
        copyBtn.disabled = false;
      }, 2000);
    } catch (err) {
      console.error("Copy failed:", err);
      alert(T.copyFail + err.message);
      copyBtn.innerHTML = COPY_ICON;
      copyBtn.disabled = false;
    }
  }));

// copy button icon states (icon button instead of text)
const COPY_ICON = copyBtn ? copyBtn.innerHTML : "";
const COPY_DONE_ICON =
  '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';

// ======================= Free layout =======================
// Seed missing free-form positions from a simple grid arrangement.
function seedFree(force) {
  if (force) images.forEach((i) => delete i.free);
  if (!images.length) return;
  const dims = getAllEffectiveDimensions();
  const n = images.length;
  const cols = Math.max(1, Math.ceil(Math.sqrt(n)));
  const rows = Math.ceil(n / cols);
  let cellW = Infinity,
    cellH = Infinity;
  dims.forEach((d) => {
    if (d.width < cellW) cellW = d.width;
    if (d.height < cellH) cellH = d.height;
  });
  const gapPx = Math.round((spacing / 100) * getMaxDim());
  images.forEach((item, i) => {
    if (item.free) return;
    const d = dims[i];
    const s = Math.min(cellW / d.width, cellH / d.height);
    const w = d.width * s,
      h = d.height * s;
    const col = i % cols,
      row = (i / cols) | 0;
    item.free = {
      x: col * (cellW + gapPx) + (cellW - w) / 2,
      y: row * (cellH + gapPx) + (cellH - h) / 2,
      w,
      h,
    };
  });
  if (!freeCanvas.w || !freeCanvas.h)
    freeCanvas = {
      w: cols * cellW + (cols - 1) * gapPx,
      h: rows * cellH + (rows - 1) * gapPx,
    };
}

// Size the free canvas to the chosen ratio, always keeping all images inside.
function applyFreeRatio(reset) {
  if (layout !== "free") return;
  let needW = 100,
    needH = 100;
  images.forEach((i) => {
    if (i.free) {
      needW = Math.max(needW, i.free.x + i.free.w);
      needH = Math.max(needH, i.free.y + i.free.h);
    }
  });
  let w = reset ? needW : Math.max(freeCanvas.w, needW);
  let h = reset ? needH : Math.max(freeCanvas.h, needH);
  if (aspectRatio !== "free") {
    const parts = aspectRatio.split(":").map(Number);
    const ar = parts[0] / parts[1];
    if (w / h < ar) w = h * ar;
    else h = w / ar;
  }
  freeCanvas = { w, h };
}

function drawFree() {
  const scale = canvasScale;
  const borderPx = Math.round((borderWidth / 100) * getMaxDim()) * scale;
  const ox = contentOffsetX * scale,
    oy = contentOffsetY * scale;
  for (let i = 0; i < images.length; i++) {
    const item = images[i];
    const f = item.free;
    if (!f) continue;
    const x = ox + f.x * scale,
      y = oy + f.y * scale,
      w = f.w * scale,
      h = f.h * scale;
    drawBorder(x, y, w, h, borderPx);
    drawTransformedImage(item, x, y, w, h);
  }
}

// ======================= On-canvas editing overlay =======================
// Replaces the thumbnail strip: hover/tap an image on the preview for a
// floating toolbar; drag to reorder (row/column/grid) or move (free).
const viewItems = [];
const hitOverlay = document.getElementById("hitOverlay"),
  floatTools = document.getElementById("floatTools"),
  rHandle = document.getElementById("rHandle"),
  cHandle = document.getElementById("cHandle");

const outPerCssPx = () =>
  canvas.clientWidth ? lastTotalW / canvas.clientWidth : 1;

function buildOverlay() {
  if (!hitOverlay) return;
  const n = images.length;
  if (hitOverlay.childElementCount !== n) {
    hitOverlay.innerHTML = "";
    for (let i = 0; i < n; i++) {
      const hit = document.createElement("div");
      hit.className = "hit";
      hit.dataset.i = i;
      const num = document.createElement("span");
      num.className = "num";
      hit.appendChild(num);
      hitOverlay.appendChild(hit);
    }
  }
  const W = canvas.width || 1,
    H = canvas.height || 1;
  // include the border frame so the highlight covers the whole tile
  const bp =
    borderWidth > 0
      ? Math.round((borderWidth / 100) * getMaxDim()) * canvasScale
      : 0;
  [...hitOverlay.children].forEach((hit, k) => {
    const it = viewItems[k];
    if (!it) {
      hit.style.display = "none"; // never leave a stale, misplaced rect
      return;
    }
    hit.style.display = "";
    hit.dataset.i = k;
    hit.querySelector(".num").textContent = k + 1;
    hit.style.left = ((it.x - bp) / W) * 100 + "%";
    hit.style.top = ((it.y - bp) / H) * 100 + "%";
    hit.style.width = ((it.w + 2 * bp) / W) * 100 + "%";
    hit.style.height = ((it.h + 2 * bp) / H) * 100 + "%";
    hit.classList.toggle("active", k === selFree);
  });
  if (selFree >= images.length) clearActive();
  else if (selFree >= 0) positionFloat();
  positionCanvasHandle();
}

function positionFloat() {
  if (!floatTools) return;
  const hit = hitOverlay && hitOverlay.children[selFree];
  if (selFree < 0 || !hit) return;
  floatTools.querySelector(".ft-num").textContent = selFree + 1;
  floatTools.classList.toggle("free", layout === "free");
  floatTools.classList.add("show");
  floatTools.style.visibility = "hidden";
  const r = hit.getBoundingClientRect();
  const fw = floatTools.offsetWidth,
    fh = floatTools.offsetHeight;
  const top = Math.max(64, r.top - fh - 10);
  let cx = r.left + r.width / 2;
  cx = Math.max(8 + fw / 2, Math.min(window.innerWidth - 8 - fw / 2, cx));
  floatTools.style.left = cx + "px";
  floatTools.style.top = top + "px";
  floatTools.style.visibility = "";
  if (layout === "free" && rHandle) {
    rHandle.classList.add("show");
    rHandle.style.left = r.right + "px";
    rHandle.style.top = r.bottom + "px";
  } else if (rHandle) {
    rHandle.classList.remove("show");
  }
}
function positionCanvasHandle() {
  if (!cHandle) return;
  if (layout === "free" && images.length) {
    const r = canvas.getBoundingClientRect();
    cHandle.classList.add("show");
    cHandle.style.left = r.right + "px";
    cHandle.style.top = r.bottom + "px";
  } else {
    cHandle.classList.remove("show");
  }
}

let pinned = false,
  hideTimer = null;
function setActive(i, pin) {
  selFree = i;
  pinned = !!pin;
  if (hitOverlay)
    [...hitOverlay.children].forEach((h, k) =>
      h.classList.toggle("active", k === i)
    );
  positionFloat();
}
function clearActive() {
  selFree = -1;
  pinned = false;
  clearTimeout(hideTimer);
  if (hitOverlay)
    [...hitOverlay.children].forEach((h) => h.classList.remove("active"));
  if (floatTools) floatTools.classList.remove("show");
  if (rHandle) rHandle.classList.remove("show");
}
const cancelHide = () => clearTimeout(hideTimer);
const scheduleHide = () => {
  if (pinned) return;
  clearTimeout(hideTimer);
  hideTimer = setTimeout(clearActive, 150);
};

if (hitOverlay) {
  // Free mode selects by click only — hover-preview would fight with
  // positioning work, so it's limited to the arranged layouts.
  hitOverlay.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch" || ovDragging || layout === "free") return;
    const hit = e.target.closest(".hit");
    if (!hit) return;
    cancelHide();
    const i = Number(hit.dataset.i);
    if (i !== selFree) setActive(i, false);
  });
  hitOverlay.addEventListener("pointerout", (e) => {
    if (e.pointerType === "touch" || layout === "free") return;
    if (e.target.closest(".hit")) scheduleHide();
  });
}
// keep the selection (and the handle itself) alive while hovering the resize grip
if (rHandle) {
  rHandle.addEventListener("pointerenter", cancelHide);
  rHandle.addEventListener("pointerleave", scheduleHide);
}
if (floatTools) {
  floatTools.addEventListener("pointerenter", cancelHide);
  floatTools.addEventListener("pointerleave", scheduleHide);
  floatTools.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]");
    if (!b || selFree < 0) return;
    const i = selFree;
    if (b.dataset.act === "rotate") rotateImage(i);
    else if (b.dataset.act === "flip") flipImage(i);
    else if (b.dataset.act === "dup") duplicateImage(i);
    else if (b.dataset.act === "front") bringToFront(i);
    else if (b.dataset.act === "del") removeImage(i);
  });
}

// tap to select · drag to reorder (or move, in Free layout)
let ovFrom = null,
  ovTo = null,
  ovDragging = false,
  ovStartX = 0,
  ovStartY = 0,
  ovFreeStart = null,
  ovScale = 1;

if (hitOverlay)
  hitOverlay.addEventListener("pointerdown", (e) => {
    const hit = e.target.closest(".hit");
    if (!hit) return;
    e.preventDefault(); // stop the browser from starting a text selection
    ovFrom = Number(hit.dataset.i);
    ovStartX = e.clientX;
    ovStartY = e.clientY;
    ovDragging = false;
    if (layout === "free") {
      const f = images[ovFrom].free;
      ovFreeStart = { x: f.x, y: f.y };
      ovScale = outPerCssPx();
    }
    window.addEventListener("pointermove", ovMove);
    window.addEventListener("pointerup", ovUp);
  });
function ovMove(e) {
  if (ovFrom === null) return;
  if (!ovDragging) {
    if (Math.abs(e.clientX - ovStartX) < 6 && Math.abs(e.clientY - ovStartY) < 6)
      return;
    ovDragging = true;
    if (layout === "free") pushHist(); // snapshot before the move mutates positions
    hitOverlay.children[ovFrom]?.classList.add("dragging");
    setActive(ovFrom, true); // keep the toolbar visible while holding the image
    if (floatTools) floatTools.style.pointerEvents = "none"; // don't block drop targets
  }
  e.preventDefault();
  if (layout === "free") {
    const f = images[ovFrom].free;
    f.x = ovFreeStart.x + (e.clientX - ovStartX) * ovScale;
    f.y = ovFreeStart.y + (e.clientY - ovStartY) * ovScale;
    scheduleUpdate();
    return;
  }
  const over = document.elementFromPoint(e.clientX, e.clientY)?.closest(".hit");
  [...hitOverlay.children].forEach((h) => h.classList.remove("drop"));
  if (over && Number(over.dataset.i) !== ovFrom) {
    over.classList.add("drop");
    ovTo = Number(over.dataset.i);
  } else ovTo = null;
}
function ovUp() {
  window.removeEventListener("pointermove", ovMove);
  window.removeEventListener("pointerup", ovUp);
  if (floatTools) floatTools.style.pointerEvents = "";
  const from = ovFrom,
    to = ovTo,
    was = ovDragging;
  ovFrom = ovTo = null;
  ovDragging = false;
  [...hitOverlay.children].forEach((h) => h.classList.remove("dragging", "drop"));
  if (was) {
    if (layout === "free" && from !== null && images[from] && images[from].free) {
      // never let an image be dragged fully off the canvas and lost
      const f = images[from].free;
      const keep = Math.min(40, f.w / 2, f.h / 2);
      f.x = Math.max(keep - f.w, Math.min(f.x, freeCanvas.w - keep));
      f.y = Math.max(keep - f.h, Math.min(f.y, freeCanvas.h - keep));
      applyFreeRatio(); // grow the canvas if the image now overhangs the edge
      scheduleUpdate();
    }
    if (layout !== "free" && to !== null && to !== from) {
      moveImage(from, to);
      setActive(to, true); // follow the moved image to its new slot
    }
  } else {
    if (from === selFree && pinned) clearActive();
    else setActive(from, true);
  }
}
document.addEventListener("pointerdown", (e) => {
  if (
    !e.target.closest(".hit") &&
    !e.target.closest(".float-tools") &&
    e.target !== rHandle &&
    e.target !== cHandle
  )
    clearActive();
});

// Free layout: corner handle resizes the selected image (keeps aspect ratio)
let rzStartW = 0,
  rzStartX = 0,
  rzScale = 1,
  rzAspect = 1;
if (rHandle)
  rHandle.addEventListener("pointerdown", (e) => {
    if (selFree < 0 || layout !== "free") return;
    e.stopPropagation();
    e.preventDefault();
    pushHist();
    const f = images[selFree].free;
    rzStartW = f.w;
    rzAspect = f.h / f.w;
    rzStartX = e.clientX;
    rzScale = outPerCssPx();
    pinned = true;
    cancelHide();
    try {
      rHandle.setPointerCapture(e.pointerId);
    } catch (err) {}
    window.addEventListener("pointermove", rzMove);
    window.addEventListener("pointerup", rzUp);
  });
function rzMove(e) {
  const f = selFree >= 0 && images[selFree] && images[selFree].free;
  if (!f) return;
  e.preventDefault();
  const nw = Math.max(30, rzStartW + (e.clientX - rzStartX) * rzScale);
  f.w = nw;
  f.h = nw * rzAspect;
  scheduleUpdate();
}
function rzUp() {
  window.removeEventListener("pointermove", rzMove);
  window.removeEventListener("pointerup", rzUp);
  applyFreeRatio(); // grow the canvas if the image now sticks out past its edge
  scheduleUpdate();
}

// Free layout: drag the canvas corner to resize the canvas itself
let cvStartW = 0,
  cvStartH = 0,
  cvStartX = 0,
  cvStartY = 0,
  cvScale = 1;
if (cHandle)
  cHandle.addEventListener("pointerdown", (e) => {
    if (layout !== "free") return;
    e.stopPropagation();
    e.preventDefault();
    pushHist();
    cvStartW = freeCanvas.w;
    cvStartH = freeCanvas.h;
    cvStartX = e.clientX;
    cvStartY = e.clientY;
    cvScale = outPerCssPx();
    frozenPreviewScale = lastPreviewScale; // keep the preview steady while dragging
    if (aspectRatio !== "free") {
      aspectRatio = "free";
      aspectRatioSelect.value = "free";
    }
    try {
      cHandle.setPointerCapture(e.pointerId);
    } catch (err) {}
    window.addEventListener("pointermove", cvMove);
    window.addEventListener("pointerup", cvUp);
  });
function cvMove(e) {
  e.preventDefault();
  freeCanvas = {
    w: Math.max(80, cvStartW + (e.clientX - cvStartX) * cvScale),
    h: Math.max(80, cvStartH + (e.clientY - cvStartY) * cvScale),
  };
  scheduleUpdate();
}
function cvUp() {
  window.removeEventListener("pointermove", cvMove);
  window.removeEventListener("pointerup", cvUp);
  frozenPreviewScale = 0;
  scheduleUpdate(); // re-fit the preview
}

// keep the floating toolbar and handles glued to the preview while scrolling
window.addEventListener(
  "scroll",
  () => {
    if (selFree >= 0) positionFloat();
    positionCanvasHandle();
  },
  true
);

// ======================= Keyboard shortcuts =======================
let nudgeG = false,
  nudgeT = null;
document.addEventListener("keydown", (e) => {
  const tag = e.target.tagName;
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
  const mod = e.ctrlKey || e.metaKey;
  const k = e.key.toLowerCase();
  if (mod && k === "z") {
    e.preventDefault();
    if (e.shiftKey) redo();
    else undo();
    return;
  }
  if (mod && k === "y") {
    e.preventDefault();
    redo();
    return;
  }
  if (mod && k === "s") {
    e.preventDefault();
    if (images.length) downloadBtn.click();
    return;
  }
  if (e.key === "Escape") {
    clearActive();
    return;
  }
  if (selFree < 0 || !images[selFree] || mod) return;
  if (k === "r") {
    e.preventDefault();
    rotateImage(selFree);
  } else if (k === "f") {
    e.preventDefault();
    flipImage(selFree);
  } else if (k === "d") {
    e.preventDefault();
    duplicateImage(selFree);
  } else if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault();
    removeImage(selFree);
  } else if (e.key.startsWith("Arrow") && layout === "free") {
    e.preventDefault();
    if (!nudgeG) {
      nudgeG = true;
      pushHist();
    }
    clearTimeout(nudgeT);
    nudgeT = setTimeout(() => (nudgeG = false), 700);
    const f = images[selFree].free;
    const step = (e.shiftKey ? 10 : 1) * outPerCssPx();
    if (e.key === "ArrowLeft") f.x -= step;
    else if (e.key === "ArrowRight") f.x += step;
    else if (e.key === "ArrowUp") f.y -= step;
    else if (e.key === "ArrowDown") f.y += step;
    scheduleUpdate();
  }
});

// ======================= New setting bindings =======================
function bindPair(rangeEl, numEl, min, max, set, hist) {
  if (!rangeEl || !numEl) return;
  let g = false;
  rangeEl.addEventListener("input", (e) => {
    const v = parseFloat(e.target.value) || 0;
    if (hist && !g) {
      g = true;
      pushHist();
    }
    numEl.value = v;
    set(v);
    scheduleUpdate();
  });
  rangeEl.addEventListener("change", () => (g = false));
  numEl.addEventListener("input", (e) => {
    let v = parseFloat(e.target.value);
    if (isNaN(v)) v = 0;
    v = Math.max(min, Math.min(max, v));
    if (hist && !g) {
      g = true;
      pushHist();
    }
    rangeEl.value = v;
    updateRangeFill(rangeEl);
    set(v);
    scheduleUpdate();
  });
  numEl.addEventListener("change", () => (g = false));
}
bindPair(outerMarginInput, outerMarginNumberInput, 0, 15, (v) => (outerMargin = v), true);
bindPair(shadowSizeInput, shadowSizeNumberInput, 0, 10, (v) => (shadowSize = v), true);
bindPair(exportQualityInput, exportQualityNumberInput, 50, 100, (v) => (exportQuality = v), false);

// ======================= "More options" desktop flyout =======================
// On desktop the details content is position:fixed (see CSS); keep it glued
// to the left of the settings column.
const moreSection = document.querySelector(".more-section");
const moreContent = moreSection ? moreSection.querySelector(".more-content") : null;
function positionMore() {
  if (!moreSection || !moreContent) return;
  if (window.innerWidth <= 968 || !moreSection.open) {
    moreContent.style.left = "";
    moreContent.style.top = "";
    moreContent.style.maxHeight = "";
    moreContent.classList.remove("placed");
    return;
  }
  const z = document.querySelector(".z");
  if (!z) return;
  const zr = z.getBoundingClientRect();
  const sr = moreSection.getBoundingClientRect();
  moreContent.style.maxHeight = window.innerHeight - 88 + "px";
  const h = moreContent.offsetHeight;
  let top = Math.min(sr.top, window.innerHeight - h - 16);
  top = Math.max(68, top);
  // only touch styles when the position actually changed (avoids jitter)
  const L = Math.max(8, zr.left - 300 - 14) + "px";
  const T = top + "px";
  if (moreContent.style.left !== L) moreContent.style.left = L;
  if (moreContent.style.top !== T) moreContent.style.top = T;
  moreContent.classList.add("placed"); // reveal once positioned
}
let moreRaf = 0;
const positionMoreRaf = (e) => {
  // scrolling inside the flyout itself must not retrigger positioning
  if (e && e.target instanceof Node && moreContent.contains(e.target)) return;
  if (moreRaf) return;
  moreRaf = requestAnimationFrame(() => {
    moreRaf = 0;
    positionMore();
  });
};
if (moreSection) {
  moreSection.addEventListener("toggle", positionMore);
  window.addEventListener("resize", positionMoreRaf);
  window.addEventListener("scroll", positionMoreRaf, true);
  // click outside closes the flyout on desktop
  document.addEventListener("pointerdown", (e) => {
    if (
      window.innerWidth > 968 &&
      moreSection.open &&
      !e.target.closest(".more-section")
    )
      moreSection.open = false;
  });
}

// ======================= Preview zoom =======================
const zoomValEl = document.getElementById("zoomVal");
function setZoom(z) {
  previewZoom = Math.min(4, Math.max(0.25, z));
  if (zoomValEl) zoomValEl.textContent = Math.round(previewZoom * 100) + "%";
  if (images.length) combineImages();
}
const zoomInBtn = document.getElementById("zoomIn"),
  zoomOutBtn = document.getElementById("zoomOut"),
  zoomFitBtn = document.getElementById("zoomFit");
if (zoomInBtn) zoomInBtn.addEventListener("click", () => setZoom(previewZoom * 1.25));
if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => setZoom(previewZoom / 1.25));
if (zoomFitBtn) zoomFitBtn.addEventListener("click", () => setZoom(1));
// Ctrl+scroll over the preview zooms too
const previewScrollEl = document.querySelector(".previewScroll");
if (previewScrollEl)
  previewScrollEl.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      setZoom(previewZoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
    },
    { passive: false }
  );
