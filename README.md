# HS5 Fresh Edition

A refreshed React + Vite website for HS5 Korean Store, using the store's supplied logo, storefront photo, meal photography and promotional campaign images.

## Live demo

[Open the live demo](https://miguelpogio.github.io/Hs5/)

Browse the menu, customize a meal, and preview an order email. The preview opens a draft you can review before sending.

## Run on Windows

1. Extract the ZIP so `package.json` is directly inside the `HS5-FRESH` folder.
2. Open Command Prompt and run:

   ```cmd
   cd /d "%USERPROFILE%\Downloads\HS5-FRESH"
   dir package.json
   npm install
   npm run dev
   ```

3. Open the localhost URL printed by Vite (usually `http://localhost:5173`).

## Production build

```cmd
npm run build
npm run preview
```

## Main features

- Editorial HS5 landing page using the supplied store and lifestyle photography.
- Searchable menu with category filters and item detail popups.
- Campaign gallery inspired by the "Build Your Moment" creative direction.
- Customer/lifestyle photography section featuring the supplied campaign models.
- Store introduction and storefront section.
- Responsive layout for desktop and mobile.

## Image notes

The promotional screenshots supplied from TikTok had interface elements baked into the image. For the website campaign gallery, crops were made to remove the top search overlay and bottom navigation controls where practical. Some promotional text is part of the original artwork and has been retained.

## Before publishing

Please confirm all prices, ingredients, availability, store address, phone, email, and opening hours with the business owner. Prices are shown only where they appeared in the supplied promotional materials. Existing contact details in the Location component should be checked before publication.
