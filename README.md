# graphql-car-service

A simple GraphQL API that lets you query and manage a list of cars. Built with Apollo Server 4 and TypeScript. Great for learning how GraphQL works — no database required, data lives in memory.

---

## What does it do?

- **List all cars** stored in the service
- **Look up a single car** by its ID
- **Add a new car** with make, model, and year
- **Update** any field on an existing car
- **Delete** a car by its ID

---

## What you need before starting

| Tool | Minimum version | How to check |
|------|----------------|--------------|
| [Node.js](https://nodejs.org) | 18+ | `node --version` |
| npm (comes with Node) | 8+ | `npm --version` |

No database, no Docker, nothing else needed.

---

## Install

```bash
# 1. Clone the repository
git clone https://github.com/glpraveen/graphql-car-service.git
github URL : https://github.com/glpraveen/graphql-car-service


# 2. Change into the project directory
cd apollo-graphql-examples/graphql-car-service

# 3. Install dependencies
npm install
```

---

## Run in development mode (recommended)

```bash
npm run dev
```

The server watches for file changes and restarts automatically. You'll see:

```
Server is running at http://localhost:4000/graphql
```

Open that URL in your browser to get the Apollo Sandbox — an interactive playground where you can write and test queries.

---


## Try it out — example queries

Paste these into the Apollo Sandbox at `http://localhost:4000/graphql`.





## Project structure

```
graphql-car-service/
├── src/
│   ├── server.ts      # Starts the Apollo Server on port 4000
│   ├── schema.ts      # Defines the GraphQL types and operations
│   └── resolvers.ts   # Implements the logic behind each query/mutation
├── dist/              # Compiled JavaScript output (created by `npm run build`)
├── package.json
└── tsconfig.json      # TypeScript compiler settings
```

---

## A note on data persistence

All car data is stored **in memory**. This means:
- The server starts with 3 sample cars pre-loaded (Toyota Camry, Honda Civic, Ford Mustang).
- Any cars you add, update, or delete **will be lost when the server restarts**.

This is by design for a learning project.

---

## Available scripts

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start with hot-reload (for development) |
| `npm run build` | Compile TypeScript to JavaScript |
