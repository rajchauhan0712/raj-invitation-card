# રાજ સાથે મેશ્વા · લગ્ન નિમંત્રણ (React + Vite)

    npm install
    npm run dev        # local preview
    npm run build      # creates /dist  (upload that folder to any web host)

## Edit content
Everything (names, dates, events, venue, family, calendar links) is in `src/data.js`.

## Paper background
`paper: 'rose'` in `src/data.js` -> 'beige' | 'cream' | 'rose'.
Preview any of them with `?paper=beige` in the address.

## Google Sheets RSVP
1. Open the wedding spreadsheet and choose **Extensions > Apps Script**.
2. Copy `apps-script/Code.gs` into the script editor and save.
3. Choose **Deploy > New deployment > Web app**. Set **Execute as** to yourself and access to **Anyone**, then deploy and authorize it.
4. Copy the web app URL ending in `/exec` into a project-root `.env.local` file as `VITE_RSVP_WEB_APP_URL=...` (see `.env.example`).
5. Restart the dev server or rebuild and redeploy the site. RSVP submissions are appended to a `RSVPs` sheet tab.

The web app is public so invitees can submit without signing in; it only appends validated RSVP fields (including guest name and an India mobile number stored with the `+91` prefix). Keep the spreadsheet itself private. Until the web app URL is configured, the form offers WhatsApp as a fallback and keeps submission disabled.

## Structure
- `src/App.jsx` – page flow (cover -> sections), petals, paper theme, inspect-deterrent
- `src/components/` – Cover, Decor, Hero, SaveTheDate (tassel + countdown), Events, Family, Location, Reception, Final, Icons
- `src/styles.css` – design (unchanged from the PHP version)
