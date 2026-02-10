# Half-Life Shipment Tracking System

A full-stack shipment tracking application with user authentication, admin dashboard, and real-time shipment status management.

## Tech Stack

### Frontend
- **React** 19.2.0 with TypeScript
- **Vite** 8.0 (Build tool)
- **React Router** 7.13 (Routing)
- **Ant Design** 6.2 (UI Components)
- **Tailwind CSS** 4.1 (Styling)

### Backend
- **Node.js** with TypeScript
- **Express** 5.2 (Web framework)
- **PostgreSQL** (Database)
- **JWT** (Authentication)
- **bcrypt** (Password hashing)

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **PostgreSQL** (v14 or higher)

## Project Structure

```
half-life/
├── half-life-fe/          # Frontend application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── utils/         # Utility functions
│   └── package.json
└── half-life-be/          # Backend application
    ├── src/
    │   ├── routes/        # API routes
    │   ├── middleware/    # Express middleware
    │   ├── db/            # Database configuration
    │   └── scripts/       # Database initialization
    └── package.json
```

## Setup Instructions

### 1. Database Setup

#### Install PostgreSQL
If you haven't installed PostgreSQL, download and install it from [postgresql.org](https://www.postgresql.org/download/).

#### Create Database
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE "half-life";

# Exit psql
\q
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd half-life-be

# Install dependencies
npm install

# Create .env file
# Copy the following content to .env file:
```

Create a `.env` file in `half-life-be/` directory:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=half-life
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_jwt_secret_key
```

> **Note**: Replace `your_postgres_password` with your actual PostgreSQL password and `your_jwt_secret_key` with a secure random string.

#### Initialize Database Tables

```bash
# Run database initialization script
npm run init-db
```

This will create the necessary tables (`users` and `shipments`).

#### Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm run build
npm start
```

The backend server will start on `http://localhost:3000`.

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd half-life-fe

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend application will start on `http://localhost:5173` (or another port if 5173 is in use).

## Running the Application

### Start Both Servers

You'll need **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd half-life-be
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd half-life-fe
npm run dev
```

### Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000/api

## Features

### User Features
- User registration with role selection (user/admin)
- User authentication with JWT
- Create new shipments
- Track shipments by ID
- View personal shipment dashboard

### Admin Features
- View all shipments from all users
- Update shipment status (Shipping Soon, Shipped, Out for Delivery, Delivered)
- Admin-only dashboard access

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login

### Shipments
- `POST /api/shipments/create` - Create new shipment (authenticated)
- `GET /api/shipments/:id` - Get shipment by ID
- `GET /api/dashboard` - Get user's shipments (authenticated)
- `GET /api/dashboard/admin` - Get all shipments (admin only)
- `PATCH /api/shipments/:id/status` - Update shipment status (admin only)

## Default User Accounts

After running `npm run init-db`, you can create test accounts through the registration page or use the API directly.

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running: `pg_isready`
- Check database credentials in `.env` file
- Ensure database exists: `psql -U postgres -l`

### Port Already in Use
- Backend: Change `PORT` in `.env` file
- Frontend: Vite will automatically suggest an alternative port

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Scripts

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend
```bash
npm run dev      # Start development server with auto-reload
npm run build    # Compile TypeScript to JavaScript
npm start        # Start production server
npm run init-db  # Initialize database tables
```

## Environment Variables

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| DB_NAME | Database name | half-life |
| DB_USER | Database user | postgres |
| DB_PASSWORD | Database password | password |
| JWT_SECRET | JWT secret key | your_secret_key |

## License

This project is private and not licensed for public use.
