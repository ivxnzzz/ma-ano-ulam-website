Every Filipino kid has asked it. You walk in from school, drop your bag, and before you even say hello — "Ma, ano ulam?" It's not just a question about food. It's a question about home.

This site is a love letter to the Filipino kitchen — to the titas who cook by feel, the nanays who never measure, and the lolas whose recipes live only in memory. We're here to write those recipes down, one dish at a time.

Every recipe here is a classic. No fusion, no shortcuts, no substitutions that betray the original. Just honest Filipino cooking, explained clearly so anyone — whether you grew up eating it or you're discovering it for the first time — can make it at home.

🏠
Home-style cooking
Recipes as they're actually made in Filipino homes, not restaurants.

📖
Clear instructions
Step-by-step guidance so you can cook with confidence, even the first time.

🇵🇭
Authentically Filipino
We keep the Tagalog names, the real ingredients, and the original flavors.

<img width="1920" height="3347" alt="ma-ano-ulam-mauve-vercel-app" src="https://github.com/user-attachments/assets/6010e059-145b-4eec-ac5b-e8edff1e0550" />

## Working on the site

```
npm install
npm run dev            # start the site at http://localhost:5173
npm test               # run the tests
npm run check:recipes  # check every recipe file (add "-- --online" to test the source links)
npm run build
```

**Recipes** are files in `src/data/recipes`, one per dish. Edit them by hand. Photos are in `public/recipes`, and each one needs its credit and licence in the recipe file. The build stops if a recipe has no steps, source or photo credit.

**Importing more recipes:** add the dish to `scripts/recipe-list.ts`, then run `npm run import -- --only=the-dish`. Files that already exist are never replaced unless you add `--force`.

**AI steps** need a Gemini key, stored in Vercel as `GEMINI_KEY`. Never give it a name that starts with `VITE_`, because those values are sent to every visitor. The button works only on Vercel, not with `npm run dev`.

## Licences

Recipe text adapted from Wikibooks and Wikipedia is shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Each photo has its own licence, listed in its recipe file and on the About page.
