# Landing Page Generator

A modern landing page generator built with Next.js, GrapesJS, and Express.js.

## Project Structure

```
landing-generator/
├── frontend/           # Next.js frontend application
├── backend/           # Express.js backend application
└── package.json       # Root package.json for managing both applications
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)

## Setup Instructions

1. Install dependencies for all projects:

```bash
npm run install:all
```

2. Create a `.env` file in the backend directory:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/landing-generator
NODE_ENV=development
```

3. Create a `.env.local` file in the frontend directory:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. Start the development servers:

```bash
npm run dev
```

This will start both the frontend (port 3000) and backend (port 5000) servers concurrently.

## Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both frontend and backend
- `npm start` - Start both frontend and backend in production mode
- `npm run dev:frontend` - Start only the frontend
- `npm run dev:backend` - Start only the backend

## Features

- Drag-and-drop page builder using GrapesJS
- Pre-built templates
- Custom component creation
- Form handling
- Responsive design
- Template management
- Page management

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
