[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/vhkDf65e)

# Photo API 📸

A RESTful API for managing photos and albums with user authentication. This is a **school project** built as part of the FED24 API Development course.

## Overview

Photo API is a backend service that allows users to:
- Create an account and authenticate using JWT
- Upload and manage photos with titles, URLs, and comments
- Organize photos into albums
- Manage their profile information
- Access photos and albums through REST endpoints

This project demonstrates best practices in building a production-ready Node.js REST API with TypeScript, including authentication, validation, error handling, and database management.

## Features

- 🔐 **User Authentication**: JWT-based authentication with secure password hashing (bcrypt)
- 📷 **Photo Management**: Create, read, update, and delete photos with metadata
- 📚 **Album Organization**: Group photos into albums and manage collections
- ✅ **Input Validation**: Comprehensive request validation using express-validator
- 🗄️ **Database**: MySQL with Prisma ORM for type-safe database operations
- 📝 **Type Safety**: Full TypeScript implementation with strict type checking
- 🧪 **Development Tools**: Nodemon for hot reloading, ESLint for code quality

## Prerequisites

Before you begin, ensure you have:
- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **MySQL** (local or remote database)
- A code editor (VS Code recommended)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd photo-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update the `.env` file with your configuration:
     ```
     DATABASE_URL="mysql://user:password@localhost:3306/photo_db"
     ACCESS_TOKEN_SECRET="your-secret-access-token-key-here"
     REFRESH_TOKEN_SECRET="your-secret-refresh-token-key-here"
     ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   ```
   This command will:
   - Create the database schema
   - Run migrations
   - Generate Prisma Client
   - Seed initial data (if defined in `prisma/seed.ts`)

## Running the Server

### Development Mode
Start the server with hot-reload during development:
```bash
npm run dev
```
The server will start on `http://localhost:3000` (or your configured PORT)

### Production Mode
Build and run the production version:
```bash
npm run build
npm start
```

## Project Structure

```
photo-api/
├── src/
│   ├── app.ts              # Express app setup
│   ├── server.ts           # Server entry point
│   ├── config.ts           # Configuration management
│   ├── prisma.ts           # Prisma client
│   ├── controllers/        # Route handlers
│   ├── services/           # Business logic
│   ├── routes/             # API route definitions
│   ├── middlewares/        # Custom middleware (auth, validation)
│   ├── validations/        # Request validation schemas
│   ├── types/              # TypeScript type definitions
│   ├── helpers/            # Utility functions
│   └── exceptions/         # Error handling
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.ts             # Database seeding
│   └── migrations/         # Database migrations
├── .env.example            # Environment variables template
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── eslint.config.mjs       # ESLint configuration
└── README.md               # This file
```

## API Documentation

The API follows REST conventions. Key endpoints include:

- **Authentication**: `/register`, `/login`, `/refresh`
- **Users**: `/profile` (requires authentication)
- **Photos**: `/photos` (create, read, update, delete - requires authentication)
- **Albums**: `/albums` (create, read, update, delete - requires authentication)
- **Album Photos**: `/albums/:albumId/photos` (add/remove photos from albums)

For detailed endpoint documentation, import `00-fed24-photos.postman_collection.json` into Postman.

## Technologies Used

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MySQL with Prisma ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcrypt for password hashing
- **Validation**: express-validator
- **Development**: Nodemon, ESLint, ts-node
- **Build Tool**: TypeScript compiler

## Quality Assurance

Run code quality checks:

```bash
npm run check        # Run all checks
npm run check:tsc    # TypeScript type checking
npm run check:0-lint # ESLint linting
```

## Build for Production

```bash
npm run build
```

This will:
- Transpile TypeScript to JavaScript
- Create a `dist/` folder with compiled code
- Deploy database schema changes
- Seed the database with initial data

The `dist/` folder can be deployed to a production server.

## About This Project

This is an educational project created as part of the FED24 API Development course. It serves as a hands-on exercise in building RESTful APIs with modern tooling and best practices.

## License

ISC
