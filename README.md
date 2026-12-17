# Cinema Screenings

A small Next.js app for scheduling film screenings in screening rooms. Data is stored in a local SQLite database using `better-sqlite3`.

## Requirements

- Node.js 20 or newer
- npm

## Running it

1. Install dependencies (this also installs `better-sqlite3`):

   ```bash
   npm install
   ```

   If `better-sqlite3` isn't installed, add it with:

   ```bash
   npm install better-sqlite3
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.


## Pages

- `/` (**Home**): lists every film with its duration.
- `/screening` (**Create Screenings**): a form to book a film into a room at a start time. The end time is worked out from the film's length. Existing screenings are listed under each room.

## Project structure

- `app/layout.tsx`: the shared header nav and footer
- `app/page.tsx`: the home page (film list)
- `app/screening/page.tsx`: the screening page
- `components/ScreeningForm.tsx`: the form for adding a screening
- `components/ScreeningCard.tsx`: the card for one screening
- `app/cinema.css`: all the app's styling
- `lib/db`: the SQLite database connection