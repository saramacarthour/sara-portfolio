# Sara MacArthur | Personal Portfolio Website

## Lab mein sab se jaldi
Extract All karein. public folder mein index.html Chrome ya Edge mein open karein.
Ask AI click karke "Which projects has Sara built?" phir "What it does?" likhein.
Wireframes mein Desktop aur Mobile switch karein. Save PNG se original image save karein.
Is mode mein Python, Ollama, Node, GPT key ya internet ki zaroorat nahi hai.
Figma links aur email delivery ke liye external services chahiye.

## Upload to Vercel from Windows
1. Extract this ZIP. On https://github.com/new create a repository called sara-portfolio.
   Select Private if preferred. Do not add a starter README.
2. In the empty repository choose “uploading an existing file”. Drag the CONTENTS
   of the extracted folder into the GitHub upload area. Keep folders intact.
   Do not upload the ZIP. Commit changes.
3. Check the repository root. It should show api/, public/, tests/, local.cjs,
   README.md, package.json and vercel.json. Especially check public/index.html
   and api/chat.js. Do not flatten files or drag an extra parent folder.
4. Go to https://vercel.com/new and sign in with GitHub. Authorize access to
   the repository, find sara-portfolio, then Import.
5. Framework Preset = Other. Root Directory = ./ (repository root).
   Output Directory = public (already set in vercel.json). No build command
   or dependencies needed. Leave the build override empty. Click Deploy.
6. Open the production .vercel.app URL in a private browser window. Try both
   wireframe tabs, the assistant, a follow-up, CV download and email draft.
   Share the production URL, not your Vercel dashboard or protected preview.
7. If the root page is missing, verify that public/index.html is at the
   correct location and the output is public. Commit a fix and redeploy.

## Chat modes
Default: on-device retrieval. English and Roman Urdu topic rules, character
trigram TF-IDF similarity and the previous topic help match free-text questions.
The answers refer to a saved Figma snapshot. They can miss unusual questions.
This is not a generative model or a live sync with Figma.

Optional: server-side generative replies using the OpenAI Responses API.
In Vercel project Settings > Environment Variables, set both in Production:
- OPENAI_API_KEY (only your own funded OpenAI API credential)
- CHAT_ACCESS_CODE (choose a separate random private demo passphrase of at least
  12 ASCII characters; a longer unique random code is better)
Optional OPENAI_MODEL overrides gpt-5.4-mini. Redeploy after changing variables.
Open Ask AI > GPT. Only enter the demo passphrase, never the API key.
Do not put either secret into GitHub. The code is for a supervised demo.
GPT sends the public board notes, question and up to five recent exchanges to
OpenAI. API usage is billed separately. Set provider usage controls and add
server-side traffic limits before enabling broader paid access.
Reset clears GPT mode and chat history. If GPT is unavailable the local
assistant still works. The public, no-key visitor experience is retrieval only.

## What the website does
- A responsive student portfolio with two named projects, wireframe viewer
  and export, CV, chat and contact. The third placeholder and admin dashboard
  were omitted from the live interface. Original PNGs still show design placeholders.
- Contact opens an email draft addressed to sarahmaclsp@gmail.com. Press Send
  in your email app, or copy the message to webmail. No server stores messages.
- CV downloads as HTML. Open it and choose Print or save as PDF.
- The public email and exported wireframes are included in this public site.
  The live Figma links depend on your file's viewing permissions.
- This release uses browser JavaScript and an optional Vercel Node function.
  Older Python, SQLite and Ollama reports describe earlier lab versions.

## Optional local server and checks
With Node.js 22+ installed run npm start from this folder, then visit
http://localhost:8000. Ctrl+C stops it. npm test checks topic retrieval,
simulated interface actions and the API handler with a simulated GPT provider.
No npm install is needed.
