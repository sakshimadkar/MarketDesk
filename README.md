# MarketDesk demo workspace

MarketDesk is an educational investing-platform demo with a public website, a
React trading dashboard, and an Express/MongoDB backend. It uses sample market
values and simulated account activity; it is not a brokerage and does not
place real trades or provide investment advice.

## Project structure

- `frontend/` - public pages, account signup and login
- `dashboard/` - watchlist, portfolio, orders and account views
- `backend/` - Express API and MongoDB models

## Run locally

Install dependencies inside each application folder:

```powershell
cd backend
npm install

cd ..\frontend
npm install

cd ..\dashboard
npm install
```

Configure the backend `backend/.env` with:

```text
PORT=3002
MONGO_URL=<your MongoDB connection string>
SESSION_SECRET=<set a long random value before production deployment>
```

Set `REACT_APP_BACKEND_URL=http://localhost:3002` in both `frontend/.env` and
`dashboard/.env`. The public site's login redirects to port 3001 by default;
set `REACT_APP_DASHBOARD_URL` in `frontend/.env` if the dashboard runs elsewhere.

Start the backend, public site and dashboard in separate terminals:

```powershell
cd backend
npm start
```

```powershell
cd frontend
npm start
```

```powershell
cd dashboard
$env:PORT = "3001"
npm start
```

## Build and test

Run `npm run build` in both `frontend/` and `dashboard/`. The dashboard's
focused Orders and demo trade-flow regression tests can be run with:

```powershell
npm test -- --watchAll=false --runInBand
```
