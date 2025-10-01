# Next.js + Shadcn + Supabase Boilerplate

A modern starter boilerplate that combines:

- **[Next.js 14](https://nextjs.org/)** – App Router, Server Components, and optimized DX.
- **[Tailwind CSS v4](https://tailwindcss.com/)** – Utility-first CSS framework with the new v4 features like CSS Cascade Layers, better performance, and zero-config setup.
- **[Shadcn/ui](https://ui.shadcn.com/)** – Re-usable, accessible, and customizable UI components built with Radix UI and Tailwind CSS.
- **[Supabase](https://supabase.com/)** – Database, authentication, and real-time backend-as-a-service.

This setup provides an opinionated foundation for building SaaS apps, dashboards, or any product that needs authentication, database integration, and a polished UI out of the box.

---

## Features

- 🔑 **Authentication** – Supabase auth pre-configured with SSR helpers.  
- 📦 **Database Integration** – Ready-to-use Supabase client for querying your Postgres DB.  
- 🎨 **UI Components** – Shadcn/ui components styled with TailwindCSS.  
- ⚡ **Next.js App Router** – Routing, layouts, and server actions.  
- 🌙 **Dark Mode Support** – Toggle between light/dark themes.  
- 🛠️ **Developer Experience** – ESLint, Prettier, and TypeScript included.

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/eselle/next-boilerplate
cd next-boilerplate
```

### 2. Install dependencies
```bash
pnpm install
# or
npm install
# or
yarn install
```

3. Set up environment variables

Create a .env.local file in the root of your project:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY=your-publishable-key
```

👉 You can find these keys in your Supabase Project Settings
.

4. Run the development server

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

Your app should now be running at http://localhost:3000
.

```bash
📂 Project Structure
.
├── app/                # Next.js App Router
│   ├── (page-name)/         # Page routes
│   └── layout.tsx      # Root layout
├── components/         # Web components
├── lib/                # Supabase client, utils, helpers
├── styles/             # Global styles
├── .env.local          # Environment variables
├── ...
├── packages/           
│   └── ui/             # UI components with Shadcn 
├── ...
```

🧩 UI Components

This boilerplate ships with Shadcn/ui already set up. To add more components:

```bash
pnpm shadcn add button card input
```

📖 Check out shadcn/ui docs
 for the full list.

🔐 Authentication

Supabase Auth is integrated. Example usage:

```bash
import { createClient } from "@/lib/supabase/server"

export default async function Page() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return <pre>{JSON.stringify(user, null, 2)}</pre>
}
```

📜 Scripts

```bash
dev – Start dev server

build – Build production app

start – Start production server

lint – Run ESLint

format – Run Prettier
```

🛣️ Roadmap

 Add testing setup (Playwright / Jest / Vitest)

 Example CRUD with Supabase DB

 Multi-tenant auth example

 Deployment guide (Vercel + Supabase)