# Evidence Box

Frame a screenshot or video of an online post with reporting details, ready to submit to law enforcement.

## What it does
- Adds date and time (IST), reporter's IP (masked by default), file name, SHA-256, post link and notes
- Optional "UNVERIFIED / FALSE CLAIM" diagonal stamp
- Downloads a zip with the unchanged original and a submission template

## Privacy
Your file is processed in the browser and is never uploaded. The server only returns your IP and the current time; your hosting provider may keep its own request logs.

## Limits
- The framed copy supports a report; it does not prove anything by itself. It is made on the reporter's device and can be faked.
- Keep the original file and the post URL. Electronic records in India may need a certificate under Section 63 of the Bharatiya Sakshya Adhiniyam for court use.
- Video is re-recorded in real time.
- Never use this for sexual images of children. Do not copy them; report the link at cybercrime.gov.in.

## Run locally
    npm install
    npm start

## Deploy
    npx vercel --prod

## Licence
MIT
