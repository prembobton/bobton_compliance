# Bobton Compliance

## Running the main website

The main website lives in [`bobton_main_website/`](bobton_main_website/).

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (comes with Node.js)

### Steps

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

5. Open the local URL shown in the terminal (usually http://localhost:5173) in your browser.

### Other useful commands

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run build`   | Builds the site for production       |
| `npm run preview` | Previews the production build        |
| `npm run lint`    | Checks the code for lint errors      |
| `npm run format`  | Formats the code with Prettier       |
