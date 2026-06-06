# VELOX Motors

VELOX Motors is a premium dealership platform showcasing electric hypercars and vintage motorcycles. Built with Next.js, Prisma, and NextAuth.js.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Database:** SQLite with Prisma ORM
- **Authentication:** NextAuth.js (Credentials Provider)
- **Styling:** Vanilla CSS with CSS Modules

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up the database:**
   This project uses SQLite for easy local setup. The database schema and seed data are managed via Prisma. Run the following commands to initialize the database and populate it with sample vehicles and users:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Demo Accounts

After running the database seeder (`npx prisma db seed`), the following demo accounts will be available for testing:

- **Admin Account:**
  - Email: `admin@velox-motors.de`
  - Password: `admin123`

- **Standard User Account:**
  - Email: `user@velox-motors.de`
  - Password: `user123`

## Key Features
- **Vehicle Registry Pattern:** Dynamic form generation, filtering, and specification rendering based on a central configuration (`src/registry/vehicleRegistry.js`).
- **Server Actions:** All database mutations (creating vehicles, updating profiles, submitting inquiries) are handled securely via Next.js Server Actions.
- **Role-Based Access Control:** Admin-only routes and actions are protected by auth guard helpers and middleware.

## Project Structure
- `src/app`: Next.js App Router pages, layouts, and API routes.
- `src/components`: Reusable UI primitives, layouts, and feature-specific components.
- `src/actions`: Server actions for database operations.
- `src/lib`: Core utilities (Prisma client singleton, auth configuration, general utilities).
- `src/registry`: Configuration mapping for different vehicle types.
- `prisma`: Database schema and seeding scripts.
