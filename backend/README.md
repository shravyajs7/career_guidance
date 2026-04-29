# CareerGuide Backend API

Node.js/Express backend for the CareerGuide career guidance platform.

## Features

- RESTful API with comprehensive endpoints
- JWT authentication with role-based access control
- Real-time chat with Socket.io
- Career matching algorithm
- Automated insights and notifications
- PostgreSQL database with Prisma ORM
- Redis caching support
- Rate limiting and security middleware

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Set up the database:**
   ```bash
   npm run db:migrate
   npm run db:generate
   npm run db:seed
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `POST /api/v1/auth/refresh` - Refresh access token

### Assessments
- `GET /api/v1/assessments` - Get all assessments
- `POST /api/v1/assessments/:id/submit` - Submit assessment

### Users
- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update profile

### Admin
- `GET /api/v1/admin/users` - Get all users
- `GET /api/v1/admin/stats` - System statistics

## Project Structure

```
src/
├── app.js              # Express app setup
├── routes/v1/          # API route handlers
├── controllers/        # Business logic
├── middleware/         # Custom middleware
├── services/          # Business services
├── sockets/           # Socket.io handlers
├── jobs/              # Scheduled jobs
└── utils/             # Utility functions

prisma/
├── schema.prisma      # Database schema
└── seed.js           # Database seeding
```

## Environment Variables

See `.env.example` for all required environment variables.

## Scripts

- `npm run dev` - Start development server with nodemon
- `npm run start` - Start production server
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio
- `npm run lint` - Run ESLint

## Technologies

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Prisma** - Database ORM
- **PostgreSQL** - Primary database
- **Redis** - Caching (optional)
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcrypt** - Password hashing