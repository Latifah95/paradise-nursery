# Paradise Nursery

A React plant shop built with Vite and Redux Toolkit for IBM's Developing Front-End Apps with React course. Browse 18 plants in three collections, add them to a cart, change quantities, and see the total update immediately.

## Run locally

With Node.js 22.12 or newer installed, run:

```sh
npm ci
npm run dev
```

## Preview the production build

```sh
npm run build
npm run preview
```

## Shopping flow

Select **Get Started**, browse a collection, then select **Add to Cart**. The cart icon shows the total number of units. Open the cart to adjust quantities, delete a plant, or continue shopping. Decreasing the last unit removes the plant and enables its catalog button again. Checkout displays a coming-soon message. Cart contents are held in memory while the app is open.

## Project files

| File | Purpose |
| --- | --- |
| src/App.jsx | Navigation, cart badge, and landing page |
| src/AboutUs.jsx | Nursery introduction |
| src/App.css | Landing background and responsive layouts |
| src/ProductList.jsx | Categorized catalog and add-to-cart interaction |
| src/CartSlice.jsx | Redux actions, reducers, and totals |
| src/CartItem.jsx | Cart controls, line totals, checkout, and navigation |

## Photography

Plant photographs from Pixabay and Unsplash were selected from the [IBM Skills Network starter catalog](https://github.com/ibm-developer-skills-network/e-plantShopping/blob/master/src/ProductList.jsx). The [landing photograph](https://images.unsplash.com/photo-1416879595882-3373a0480b5b) is from Unsplash. Images are included locally so the store can display them without third-party image requests.
