# AI Career Navigator

A React prototype that lets students enter their skills and explore suggested career paths. This repository shows the frontend of the recommendation flow; it is not a hosted demo.

## What to review

- [Recommendation flow](App.js#L11-L28): the UI sends a skills string to a local `POST /predict-career` endpoint and renders the returned `recommended_careers` list.
- [Career dashboard](Dashboard.js): a Chart.js visualization with sample data. The chart is illustrative, not live labor-market data.

## Run locally

The recommendation flow expects a compatible local API at `http://127.0.0.1:5000/predict-career`. It sends JSON such as `{"skills":"Python, SQL"}` and expects a response shaped like `{"recommended_careers":["Example role"]}`. The backend is not bundled with this repository.

In a standard Create React App project layout, install dependencies with `npm ci` and use `npm start`. The uploaded source files are at the repository root; Create React App expects app source under `src/` and a `public/index.html`. This snapshot is provided for code review and is not verified to run end to end as cloned.

## Stack

React, Axios, React Router, Framer Motion, and Chart.js.
