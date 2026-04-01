# Finance Data Processing and Access Control Backend

A RESTful backend for a finance dashboard system with role-based access control, financial record management, and dashboard analytics.

## Project Links

- Live API: https://finance-backend-zmtt.onrender.com
- Postman Documentation: https://documenter.getpostman.com/view/45894584/2sBXiokUfL

## Features

- JWT-based authentication and authorization
- Role-based access control for `admin`, `analyst`, and `viewer`
- Financial record CRUD with soft delete support
- Dashboard analytics for summary, categories, trends, and recent activity
- Filtering, pagination, and search for financial records
- Joi-based request validation
- Global error handling with consistent API responses
- Rate limiting for API and auth routes
- Seed script with sample users and financial records

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (`jsonwebtoken`)
- bcryptjs
- Joi
- express-rate-limit
- cors
- morgan
- dotenv

## Project Structure

```text
src/
|-- config/         # Database connection and environment config
|-- controllers/    # Request handlers
|-- middlewares/    # Auth, RBAC, validation, rate limiting, error handling
|-- models/         # Mongoose models
|-- routes/         # Express route definitions
|-- services/       # Business logic layer
|-- utils/          # Helpers, constants, response/error classes
|-- validators/     # Joi validation schemas
|-- app.js          # Express app setup
`-- seed.js         # Seed script for demo data
server.js           # Application entry point
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection

### Installation

```bash
git clone <repo-url>
cd Finance-Backend
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance-backend
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

## Available Scripts

```bash
npm run dev   # Start in development with nodemon
npm start     # Start production server
npm run seed  # Seed sample users and records
```

The server runs on `http://localhost:5000` by default.

## Health Check

- `GET /health` - Returns API status and timestamp

## Seed Data

Running `npm run seed` clears existing users and financial records, then inserts sample data.

Default credentials:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| Analyst | analyst@example.com | analyst123 |
| Viewer | viewer@example.com | viewer123 |

## API Endpoints

### Auth

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user profile | Authenticated |

### Users

Admin-only routes:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create user with role |
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| PATCH | `/api/users/:id/role` | Assign or update role |
| PATCH | `/api/users/:id/status` | Toggle active/inactive status |
| DELETE | `/api/users/:id` | Delete user |

### Financial Records

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/records` | List records with filters | Admin, Analyst, Viewer |
| GET | `/api/records/:id` | Get a single record | Admin, Analyst, Viewer |
| POST | `/api/records` | Create a record | Admin |
| PUT | `/api/records/:id` | Update a record | Admin |
| DELETE | `/api/records/:id` | Soft delete a record | Admin |

Supported query parameters for `GET /api/records`:

- `type` - `income` or `expense`
- `category` - category name
- `startDate` - ISO date lower bound
- `endDate` - ISO date upper bound
- `page` - page number, default `1`
- `limit` - records per page, default `20`
- `search` - text search on `notes`
- `sort` - sort expression, default `-date`

### Dashboard

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/dashboard/summary` | Income, expenses, and net summary | Admin, Analyst, Viewer |
| GET | `/api/dashboard/categories` | Category-wise totals | Admin, Analyst |
| GET | `/api/dashboard/trends` | Monthly financial trends | Admin, Analyst |
| GET | `/api/dashboard/recent` | Recent activity | Admin, Analyst, Viewer |

## Roles and Permissions

| Action | Viewer | Analyst | Admin |
|--------|--------|---------|-------|
| View dashboard summary | Yes | Yes | Yes |
| View recent activity | Yes | Yes | Yes |
| View records | Yes | Yes | Yes |
| View category totals | No | Yes | Yes |
| View monthly trends | No | Yes | Yes |
| Create, update, delete records | No | No | Yes |
| Manage users | No | No | Yes |

## Data Models

### User

- `name`: String, required
- `email`: String, unique, required
- `password`: String, hashed with bcrypt
- `role`: `viewer | analyst | admin`
- `status`: `active | inactive`

### Financial Record

- `amount`: Number, positive, required
- `type`: `income | expense`
- `category`: `salary`, `freelance`, `investment`, `rent`, `utilities`, `groceries`, `transport`, `entertainment`, `healthcare`, `education`, `other`
- `date`: Date, required
- `notes`: Optional string
- `createdBy`: Reference to `User`
- `isDeleted`: Boolean soft delete flag
- `deletedAt`: Date set on delete

## Error Response Format

All errors return a consistent JSON shape:

```json
{
  "success": false,
  "message": "Description of what went wrong.",
  "errors": ["Detail 1", "Detail 2"]
}
```

## Notes

- New users default to the `viewer` role unless assigned otherwise by an admin.
- JWT expiry is configurable through `JWT_EXPIRES_IN`.
- Financial records use soft delete and are excluded from normal queries.
- Amounts are stored as positive values, while `type` determines whether they are income or expense.
