# Bobton Compliance

This repository holds two web applications:

| Folder                                         | What it is                     | Built with             | Local address           |
| ---------------------------------------------- | ------------------------------ | ---------------------- | ----------------------- |
| [`bobton_main_website/`](bobton_main_website/) | The main Bobton Compliance website | Vite + TanStack Start | http://localhost:8080 |
| [`bobton360-landing/`](bobton360-landing/)     | The Bobton360 landing page     | Next.js 16             | http://localhost:3100   |

## Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later (the landing page pins version 24 in `.nvmrc`)
- npm (comes with Node.js)

## Running the main website

1. Go to the website folder:

   ```bash
   cd bobton_main_website
   ```

2. Install the dependencies (first time only):

   ```bash
   npm install
   ```

3. Set up your environment variables: copy `.env.example` to `.env` and fill in the Supabase values.

   ```bash
   cp .env.example .env
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually http://localhost:8080) in your browser.

### Other useful commands

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run build`   | Builds the site for production  |
| `npm run preview` | Previews the production build   |
| `npm run lint`    | Checks the code for lint errors |
| `npm run format`  | Formats the code with Prettier  |

## Running the Bobton360 landing page

The landing page is a Next.js application that builds to plain static files. It needs no API, sign-in or
server, and no `.env` file to run locally.

1. Go to the landing page folder:

   ```bash
   cd bobton360-landing
   ```

2. Install the dependencies (first time only). `npm ci` installs the exact versions from `package-lock.json`:

   ```bash
   npm ci
   ```

   It may warn that it skipped install scripts for `@parcel/watcher` and `@swc/core`. You can ignore this.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3100 in your browser.

### Building for production

```bash
npm run build    # writes the static site to ./out
npm start        # serves ./out on http://localhost:3100
```

Upload the contents of `out/` to any static host. To point the Sign up, Sign in, Book a demo and Support
links at the real Bobton360 app, set its address when you build:

```bash
NEXT_PUBLIC_APP_URL=https://your-bobton360-site npm run build
```

More details are in the landing page's own [README](bobton360-landing/README.md).
