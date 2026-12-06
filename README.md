# Floodsafe overview website

Static, responsive project overview. Open index.html locally or deploy the directory to Vercel with Framework Preset Other and no build command.

## Shared menu and footer

For another page in this folder, copy the structure of `data.html`. Give it its own title and meta description. Keep these two lines in the head:

```html
<link rel="stylesheet" href="styles.css">
<script defer src="main.js"></script>
```

Use the filename without the extension for `data-page`. For example:

```html
<body data-page="data">
    <a class="skip" href="#main">Skip to content</a>
    <header data-site-header></header>
    <main id="main" tabindex="-1">Your page content</main>
    <footer data-site-footer></footer>
</body>
```

`main.js` fills both shared elements and marks the matching menu link as the current page. Edit the menu and footer there. Edit their appearance in `styles.css`. The original overview is saved in `index-old.html`. Its old stylesheet and script filenames forward to the shared files.

The four topic pages contain the data, first model, project journey and system sections. Vercel uses the existing `cleanUrls: true` setting to serve `/data`, `/model`, `/journey` and `/system`. For a local file preview, open the corresponding `.html` files.

The simulation video and live interactive prototype are connected in their respective sections (the simulation video player and the deployed map prototype at https://map-simulation-three.vercel.app/).

Content is based on the supplied project summary and architecture documents. Repository source was inaccessible and is not incorporated. Google Fonts is optional; system sans-serif fonts are the fallback.

