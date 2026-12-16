# A Letter for Owethu: birthday website

A romantic, interactive birthday site. Plain HTML, CSS and JavaScript, so there is no build step.

## Folder layout
```
index.html        the page
404.html          friendly "page not found"
favicon.svg       tab icon
vercel.json       Vercel settings (clean URLs, hides it from search engines)
css/style.css     all the styling
js/data.js        YOUR CONTENT: memories, reasons, letter, photos, optional lock
js/main.js        the animations and interactions
assets/photos/    photo1.jpg to photo5.jpg
```

## Change the words and photos
- Open `js/data.js`. Everything personal is there: memories, petal reasons, captions and the letter.
- To swap a photo, replace the file in `assets/photos/` with the same name (photo1.jpg etc.).
- To add a photo, upload `photo6.jpg` and add a line to `photos:[...]` in `js/data.js`.
- Song: a hidden YouTube player (no video shown) plays it when "Play our song" is pressed. It uses the YouTube video ID in `js/data.js` (`songId`). To change the song, paste the part after `v=` from any YouTube link. The video must allow embedding.
- Lock until a date: in `js/data.js` set `unlockAt:"2026-12-17T00:00:00+02:00"`. The page then shows a countdown until then. This is a gentle surprise lock, not security.

## Put it on GitHub (no coding tools needed)
1. Unzip this folder on your computer.
2. At github.com click **+**, then **New repository**. Name it (for example `owethu-birthday`), choose **Public**, and click **Create repository**.
3. Click **uploading an existing file**.
4. Open the unzipped folder, select **everything inside it** (index.html, css, js, assets and the rest), and drag it all onto the GitHub page. Do not drag the outer folder itself, or index.html ends up one level too deep.
5. Wait for the uploads to finish, then click **Commit changes**.
6. Check that `index.html` is visible on the repository's first page.

## Deploy on Vercel (free)
1. Go to vercel.com and choose **Sign Up**, then **Continue with GitHub**.
2. Click **Add New**, then **Project**, find your repository and click **Import**.
3. Set **Framework Preset** to **Other**. Leave Build Command and Output Directory empty. Root Directory stays `./`.
4. Click **Deploy**. In about 30 seconds you get a link like `https://owethu-birthday.vercel.app`.
5. Open it on your phone and tap through every scene before sending it.

Any change you commit on GitHub redeploys automatically within a minute, on the same link.

## Troubleshooting
- **404 on the link:** index.html is not in the root of the repository.
- **Photos missing:** the `assets/photos` folder did not upload. Upload it again.
- **No sound:** phones only allow sound after a tap, so it plays when the seal is tapped.
