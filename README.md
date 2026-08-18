# PharmEx — Smart Pharmacy Inventory & Expiry Management System

PharmEx helps a pharmacy manage medicines, sales, purchases, and suppliers, and
keeps an eye on stock that's low or close to expiry. It ships as:

- **Desktop app** — built with [Electron](https://www.electronjs.org/)
- **Web app** — a lightweight [Express](https://expressjs.com/) server that serves the same UI in a browser

Both share the same MySQL database and the same backend logic.

## Features

- Medicine inventory with batch numbers, quantity, price, and low-stock limits
- Expiry tracking so you can spot soon-to-expire stock
- Sales recording with automatic stock deduction
- Purchase records per supplier
- Supplier management
- Reports overview
- Simple username/password login

## Tech Stack

| Layer      | Technology            |
|------------|------------------------|
| Desktop    | Electron               |
| Web server | Node.js + Express      |
| Database   | MySQL (via `mysql2`)   |
| Frontend   | HTML, CSS, JavaScript  |

## Project Structure

```
PharmEx/
├── Database/            # SQL dumps to set up the MySQL schema
├── web/                 # Web (browser) version — Express server + static UI
│   ├── server.js
│   ├── index.html
│   ├── medicines.html
│   ├── script.js
│   └── style.css
├── main.js               # Electron entry point (desktop app)
├── db.js                  # MySQL connection pool (shared by desktop + web)
├── login.html / login.js / login.css
├── index.html, medicines.html, sales.html, purchases.html,
│   suppliers.html, reports.html, expiry.html
├── data.js
├── package.json
└── .env.example
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer (includes npm)
- [MySQL](https://dev.mysql.com/downloads/) server running locally (or reachable remotely)

## 1. Clone and install

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
npm install
```

## 2. Set up the database

1. Create a database named `pharmex` in MySQL.
2. Import each SQL file from the `Database/` folder into it, for example:

   ```bash
   mysql -u root -p pharmex < Database/pharmex_users.sql
   mysql -u root -p pharmex < Database/pharmex_medicines.sql
   mysql -u root -p pharmex < Database/pharmex_suppliers.sql
   mysql -u root -p pharmex < Database/pharmex_purchases.sql
   mysql -u root -p pharmex < Database/pharmex_sales.sql
   ```

## 3. Configure your credentials

Copy the example environment file and fill in your own local MySQL credentials:

```bash
cp .env.example .env
```

Then edit `.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=pharmex
DB_PORT=3306
```

`.env` is listed in `.gitignore`, so your real password is never committed.

## 4. Run the app

### Desktop app (Electron)

```bash
npm install
npm start
```

This opens the PharmEx desktop window, starting at the login screen.

### Web app (browser)

```bash
npm install
node web/server.js
```

or, using the shortcut script added to `package.json`:

```bash
npm run web
```

Then open **http://localhost:3000** in your browser.

## Default Login

The seed data in `Database/pharmex_users.sql` creates one account:

| Username | Password | Role  |
|----------|----------|-------|
| `admin`  | `1234`   | admin |

> ⚠️ This is a demo credential for local testing only. Passwords are stored in
> plain text in this version, so if you deploy PharmEx anywhere public, change
> this password immediately and add proper password hashing (e.g. `bcrypt`)
> before going live.

## Building a Windows installer (optional)

```bash
npm run build
```

This uses `electron-builder` to produce a distributable `.exe` in a `dist/` folder.

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
