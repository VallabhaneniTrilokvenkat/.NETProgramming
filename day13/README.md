# Flickhouse · Movie Booking App

A responsive Angular movie-ticket browsing and booking demo built with Bootstrap 5. It uses static in-memory data and classic Angular structural directives for filtering, conditional rendering, and movie-card content.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200`. Create a production bundle with `npm run build`.

## What is included

- Eight sample films with poster imagery, language, genre, description, release date, runtime, pricing, discount, rating, seats, and status
- Reusable header, movie-list, movie-card, and footer standalone components
- Language and status filters, showtime list, empty-state feedback, and selected-film JSON debug view
- In-memory seat booking that updates remaining seats and changes the status to Housefull when the last seat is booked
- Angular `*ngFor`, `*ngIf`, and `ngSwitch`, plus `ngClass` and `ngStyle`
- `appMovieHighlight` and `appTrendingMovie` directives
- `discount` and `movieDuration` custom pipes alongside the built-in pipes used in the cards
- Bootstrap responsive grid, cards, buttons, badges, alerts, form controls, and seat progress bars

No backend, account, or payment integration is used. Booking state resets when the page reloads.
