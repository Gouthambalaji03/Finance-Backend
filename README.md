# Finance Data Processing and Access Control Backend

A RESTful backend for a finance dashboard system with role-based access control, financial record management, and summary analytics.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken + bcryptjs)
- **Validation:** Joi
- **Rate Limiting:** express-rate-limit
- **Other:** cors, morgan, dotenv, http-status-codes

## Project Structure

```
src/
├── config/         # Database connection and environment config
├── models/         # Mongoose schemas (User, FinancialRecord)
├── middlewares/     # Auth, RBAC, validation, error handling
├── validators/     # Joi validation schemas
├── controllers/    # Request handlers
├── services/       # Business logic layer
├── routes/         # Express route definitions
├── utils/          # ApiError, ApiResponse, constants
└── app.js          # Express app setup
```

## Setup

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

```bash
git clone <repo-url>
cd finance-backend
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance-backend
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### Seed Database (optional)

Populates the database with an admin, analyst, and viewer user plus 15 sample financial records:

```bash
npm run seed
```

**Default credentials after seeding:**
| Role    | Email               | Password    |
|---------|---------------------|-------------|
| Admin   | admin@example.com   | admin123    |
| Analyst | analyst@example.com | analyst123  |
| Viewer  | viewer@example.com  | viewer123   |

### Run

```bash
# Development (with hot reload)
npm run dev

# Production
npm start
```

The server starts on `http://localhost:5000`.

## API Endpoints

### Auth

| Method | Endpoint           | Description          | Access  |
|--------|--------------------|----------------------|---------|
| POST   | /api/auth/register | Register a new user  | Public  |
| POST   | /api/auth/login    | Login                | Public  |
| GET    | /api/auth/me       | Get current user     | Authenticated |

### Users (Admin only)

| Method | Endpoint                | Description          |
|--------|-------------------------|----------------------|
| POST   | /api/users              | Create user (with role) |
| GET    | /api/users              | List all users       |
| GET    | /api/users/:id          | Get user by ID       |
| PUT    | /api/users/:id          | Update user          |
| PATCH  | /api/users/:id/role     | Assign role          |
| PATCH  | /api/users/:id/status   | Toggle active/inactive |
| DELETE | /api/users/:id          | Delete user          |

### Financial Records

| Method | Endpoint            | Description              | Access              |
|--------|---------------------|--------------------------|---------------------|
| GET    | /api/records        | List records (filtered)  | Viewer, Analyst, Admin |
| GET    | /api/records/:id    | Get single record        | Viewer, Analyst, Admin |
| POST   | /api/records        | Create record            | Admin               |
| PUT    | /api/records/:id    | Update record            | Admin               |
| DELETE | /api/records/:id    | Delete record            | Admin               |

**Query Parameters for GET /api/records:**

- `type` — filter by `income` or `expense`
- `category` — filter by category (salary, rent, groceries, etc.)
- `startDate` — filter records from this date (ISO format)
- `endDate` — filter records until this date (ISO format)
- `page` — page number (default: 1)
- `limit` — records per page (default: 20)
- `search` — full-text search on notes field
- `sort` — sort field (default: `-date`)

### Dashboard

| Method | Endpoint                 | Description           | Access              |
|--------|--------------------------|-----------------------|---------------------|
| GET    | /api/dashboard/summary   | Income, expenses, net | Viewer, Analyst, Admin |
| GET    | /api/dashboard/categories| Category-wise totals  | Analyst, Admin      |
| GET    | /api/dashboard/trends    | Monthly trends        | Analyst, Admin      |
| GET    | /api/dashboard/recent    | Recent activity       | Viewer, Analyst, Admin |

## Roles & Permissions

| Action                   | Viewer | Analyst | Admin |
|--------------------------|--------|---------|-------|
| View dashboard summary   | Yes    | Yes     | Yes   |
| View recent activity     | Yes    | Yes     | Yes   |
| View records             | Yes    | Yes     | Yes   |
| View category totals     | No     | Yes     | Yes   |
| View monthly trends      | No     | Yes     | Yes   |
| Create/update/delete records | No | No      | Yes   |
| Manage users             | No     | No      | Yes   |

## Data Models

### User
- `name` — String, required
- `email` — String, unique, required
- `password` — String, hashed with bcrypt
- `role` — `viewer` | `analyst` | `admin` (default: viewer)
- `status` — `active` | `inactive` (default: active)

### Financial Record
- `amount` — Number, positive, required
- `type` — `income` | `expense`, required
- `category` — One of: salary, freelance, investment, rent, utilities, groceries, transport, entertainment, healthcare, education, other
- `date` — Date, required
- `notes` — String, optional (max 500 chars)
- `createdBy` — Reference to User
- `isDeleted` — Boolean (soft delete flag, default: false)
- `deletedAt` — Date (null until soft-deleted)

## Error Handling

All errors return a consistent JSON format:

```json
{
  "success": false,
  "message": "Description of what went wrong.",
  "errors": ["Detail 1", "Detail 2"]
}
```

Handled cases include: validation errors, duplicate keys, invalid ObjectIds, authentication failures, authorization failures, and 404s.

## Assumptions

- New users default to the `viewer` role. Only admins can promote users.
- Passwords are hashed with bcrypt (12 salt rounds).
- JWT tokens expire in 7 days (configurable).
- Financial records use soft delete (marked as deleted, excluded from queries automatically).
- All monetary amounts are stored as positive numbers; the `type` field determines income vs. expense.
- Category list is fixed via an enum. Extend in `src/utils/constants.js` as needed.

## Optional Enhancements Included

- JWT-based authentication
- Pagination on record listing
- Filtering by type, category, and date range
- Aggregation-based dashboard analytics (MongoDB pipelines)
- Input validation with Joi
- Standardized API response format
- Global error handling with descriptive messages
- Rate limiting (100 req/15min general, 20 req/15min for auth)
- Soft delete for financial records
- Full-text search on record notes
- Admin can create users with specific roles
- Database seed script with sample data
