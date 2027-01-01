# Ma, ano ulam?

You walk in from school, drop your bag, and before you even say hello, you ask, *“Ma, ano ulam?”* What’s for dinner, Ma?

This collection of 30 Filipino recipes is a love letter to the titas who cook by feel, the nanays who never measure, and the lolas whose recipes live only in memory. Pick a dish, see what you need, and cook along one step at a time.

![The homepage suggests Chicken Adobo, with buttons to cook it or try another dish and eight illustrated ingredients to choose from.](docs/homepage.jpg)

## Find something to cook

- **Start with today’s dish.** Choose **Cook this** to open the recipe or **Something else** for another suggestion.
- **Use what you have.** Pick an illustrated ingredient to narrow the suggestions. Select it again to clear the filter.
- **Search in English or Tagalog.** Try `eggplant` or `talong`. Browse **Dishes** as a list or photo grid, filter by category, or share the search URL.
- **Cook at your own pace.** Halve, double, or triple the ingredient amounts, check off what you’ve prepared, and choose **Start cooking** for one full-screen step at a time. You can also print or share the recipe.

## Run locally

The site uses React, TypeScript, React Router, Tailwind CSS, and Vite. Recipes and photos live in this repository, so you can browse and cook without an API key.

Use Node.js 22.12+ on the 22.x line or Node.js 24.x, with npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173) or the URL Vite prints in your terminal.

| Command | What it does |
| --- | --- |
| `npm test` | Run the Vitest suite once |
| `npm run lint` | Check the code with ESLint |
| `npm run check:recipes` | Validate recipes, sources, photo files, and credits |
| `npm run check:recipes -- --online` | Also check recipe and photo source links |
| `npm run build` | Validate recipes, run TypeScript checks, and build the site in `dist/` |
| `npm run preview` | Serve the production build locally |

### Optional AI instructions

**Explain it another way with AI** asks Gemini to rephrase a recipe’s steps. To enable it on Vercel, set the server-side environment variable `GEMINI_KEY`. Keep the key out of the repository and avoid the `VITE_` prefix, which exposes values to the browser.

The Vite development server doesn’t run the [Vercel function](api/instructions.ts). The original instructions and cooking mode work independently of Gemini.

## Contribute a recipe

[Suggest a dish or report a mistake](https://github.com/ivxnzzz/ma-ano-ulam-website/issues/new) with the dish name, ingredients, steps, and where the recipe came from. A family recipe in your own words is welcome.

To make a change directly in the repository, follow these steps.

1. Create or edit a JSON file in [`src/data/recipes/`](src/data/recipes/). Use [Chicken Adobo](src/data/recipes/chicken-adobo.json) as an example. The filename must match the recipe’s `slug` followed by `.json`.
2. Include a summary, ingredients, steps, and source links. See the [recipe type](src/data/types.ts) for the available fields and categories.
3. If you have a photo you took or one with a free licence, place it in [`public/recipes/`](public/recipes/) and include its path, alt text, credit, source URL, and licence details in the recipe. Otherwise, set `"image": null`.
4. Run `npm run check:recipes` and `npm test` before opening a pull request.

### Import a dish

Add an entry to [`scripts/recipe-list.ts`](scripts/recipe-list.ts), then run `npm run import -- --only=your-dish-slug` with the new slug. The importer preserves existing files unless you pass `--force`, which can overwrite hand edits.

Review the imported text and credits. TheMealDB supplies only ingredients, so write the cooking steps in your own words.

## Sources and licences

Recipe text adapted from Wikibooks and Wikipedia is shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Each photo has its own credit and licence in the recipe file and on the site’s **About** page.

The [ingredient illustrations](src/assets/ingredients.webp) were AI-generated. The [generation notes](src/assets/ingredients.md) include the prompt and layout.
