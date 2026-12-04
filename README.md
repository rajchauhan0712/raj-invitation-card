# રાજ સાથે મેશ્વા · લગ્ન નિમંત્રણ (React + Vite)

    npm install
    npm run dev        # local preview
    npm run build      # creates /dist  (upload that folder to any web host)

## Edit content
Everything (names, dates, events, venue, family, calendar links) is in `src/data.js`.

## Paper background
`paper: 'rose'` in `src/data.js` -> 'beige' | 'cream' | 'rose'.
Preview any of them with `?paper=beige` in the address.

## Structure
- `src/App.jsx` – page flow (cover -> sections), petals, paper theme, inspect-deterrent
- `src/components/` – Cover, Decor, Hero, SaveTheDate (tassel + countdown), Events, Family, Location, Reception, Final, Icons
- `src/styles.css` – design (unchanged from the PHP version)
