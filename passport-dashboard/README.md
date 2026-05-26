# Passport Intelligence Dashboard

A modern, AI-powered social media monitoring dashboard for passport-related queries. Built with Next.js (App Router), Convex, Clerk, Tailwind CSS, shadcn/ui, and Recharts.

## Features
- **AI Processing**: Uses OpenAI to summarize posts, analyze sentiment, automatically categorize queries, and translate them to Hindi.
- **Data Integration**: Fetches real-time data from Reddit and YouTube (stubbed with mock realistic data out-of-the-box).
- **Minimal Modern UI**: A sleek dark-themed dashboard using shadcn/ui and Framer Motion.
- **Analytics**: Beautiful Recharts visualizing sentiment, categories, and platform distributions.

## Prerequisites
- Node.js (v20+)
- [Clerk Account](https://clerk.com/) (For Authentication)
- [Convex Account](https://convex.dev/) (For Database & Serverless Functions)
- [OpenAI API Key](https://platform.openai.com/) (For AI features)

## Setup Instructions

### 1. Environment Variables
Create a `.env.local` file in the root of the project:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Convex (Auto-generated when you run `npx convex dev`)
# NEXT_PUBLIC_CONVEX_URL=...
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Initialize Convex
To generate the backend database schema, types, and get your Convex URL, run:
```bash
npx convex dev
```
*This will prompt you to log in to Convex and will automatically configure your `.env.local` with the `NEXT_PUBLIC_CONVEX_URL`.*

### 4. Configure OpenAI in Convex
In your Convex Dashboard (for the project you just created), go to **Settings > Environment Variables** and add:
- `OPENAI_API_KEY`: Your OpenAI secret key.

### 5. Start the Development Server
In a separate terminal window, start the Next.js app:
```bash
npm run dev
```
Visit `http://localhost:3000` to view the dashboard!

## Syncing Real Data
Click the **"Sync Data"** button in the Top Navbar. This triggers a Convex Action that:
1. Fetches new posts from Reddit and YouTube.
2. Passes them to OpenAI for summary, sentiment analysis, and categorization.
3. Saves the processed posts to the Convex database.
4. The dashboard will automatically update in real-time.
