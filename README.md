# CareerGuide - AI-Powered Career Guidance System

A comprehensive web application that helps students and professionals discover their ideal career paths through AI-powered assessments, personalized guidance, and expert counselling.

## 🚀 Features

### Core Functionality
- **AI-Powered Career Assessments**: Comprehensive evaluations covering skills, interests, personality, and values
- **Personalized Career Matching**: Advanced algorithm that matches users with suitable career paths
- **Real-time Counselling**: Live chat with certified career counsellors
- **Resource Library**: Extensive collection of career resources, articles, and skill-building materials
- **Progress Tracking**: Detailed analytics and progress monitoring
- **Appointment Scheduling**: Book sessions with career experts

### User Roles
- **Students**: Access assessments, resources, and counselling services
- **Counsellors**: Provide guidance and manage student sessions
- **Administrators**: Full system management and analytics

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** with custom neuromorphic design system
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **Recharts** for data visualization
- **Socket.io Client** for real-time communication

### Backend
- **Node.js** with Express.js
- **PostgreSQL** with Prisma ORM
- **Redis** for session management and caching
- **JWT** for authentication
- **Socket.io** for real-time features
- **Node-cron** for scheduled tasks

### Key Libraries
- **bcrypt** for password hashing
- **Zod** for input validation
- **Axios** for API calls
- **date-fns** for date handling

## 🎨 Design System

### Neuromorphic Theme
- Deep navy base colors (#1a1f2e, #1e2535, #252d3d)
- Electric cyan accents (#00d4ff)
- Soft violet secondary colors (#7c5cbf)
- Subtle shadows and lighting effects
- Circuit board background patterns

### Components
- Fully accessible UI components
- Responsive design for all devices
- Dark theme optimized
- Smooth animations and transitions

## 📁 Project Structure

```
career_guide/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express application setup
│   │   ├── routes/v1/             # API route handlers
│   │   │   ├── auth.js
│   │   │   ├── users.js
│   │   │   ├── assessments.js
│   │   │   ├── careers.js
│   │   │   ├── resources.js
│   │   │   ├── appointments.js
│   │   │   ├── chats.js
│   │   │   ├── insights.js
│   │   │   └── admin.js
│   │   ├── controllers/           # Business logic controllers
│   │   ├── middleware/            # Custom middleware
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   ├── validate.js
│   │   │   └── rateLimiter.js
│   │   ├── services/              # Business services
│   │   │   ├── careerMatchService.js
│   │   │   ├── insightService.js
│   │   │   └── mailerService.js
│   │   ├── sockets/               # Real-time socket handlers
│   │   │   └── chatSocket.js
│   │   ├── jobs/                  # Scheduled background jobs
│   │   │   └── scheduledJobs.js
│   │   └── utils/                 # Utility functions
│   │       └── helpers.js
│   ├── prisma/
│   │   └── schema.prisma          # Database schema
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                # Reusable UI components
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Badge.tsx
│   │   │   │   ├── Loading.tsx
│   │   │   │   ├── Progress.tsx
│   │   │   │   ├── Toast.tsx
│   │   │   │   ├── Select.tsx
│   │   │   │   └── Textarea.tsx
│   │   │   ├── layout/            # Layout components
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── PageWrapper.tsx
│   │   │   └── auth/              # Authentication components
│   │   │       └── ProtectedRoute.tsx
│   │   ├── contexts/              # React contexts
│   │   │   ├── AuthContext.tsx
│   │   │   └── ToastContext.tsx
│   │   ├── pages/                 # Page components
│   │   │   ├── HomePage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── AssessmentPage.tsx
│   │   │   ├── CareerExplorerPage.tsx
│   │   │   ├── CounsellingPage.tsx
│   │   │   ├── ResourcesPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   └── RegisterPage.tsx
│   │   │   └── admin/
│   │   │       └── AdminDashboardPage.tsx
│   │   ├── api/                   # API integration
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   └── assessments.ts
│   │   ├── styles/
│   │   │   └── globals.css       # Global styles and CSS variables
│   │   ├── utils/
│   │   │   └── cn.ts             # Class name utility
│   │   ├── App.tsx               # Main app component
│   │   └── main.tsx              # App entry point
│   ├── index.html                # HTML template
│   ├── vite.config.ts            # Vite configuration
│   ├── tailwind.config.js        # Tailwind CSS configuration
│   ├── tsconfig.json             # TypeScript configuration
│   ├── package.json              # Frontend dependencies
│   └── postcss.config.js         # PostCSS configuration
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis (optional, for production)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/careerguide"
   JWT_SECRET="your-super-secret-jwt-key"
   JWT_REFRESH_SECRET="your-refresh-token-secret"
   REDIS_URL="redis://localhost:6379"
   EMAIL_SERVICE_API_KEY="your-email-service-key"
   NODE_ENV="development"
   PORT=5000
   ```

4. **Set up the database:**
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🔧 Development

### Available Scripts

#### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

#### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Code Quality
- **ESLint** for code linting
- **TypeScript** for type safety
- **Prettier** for code formatting (via ESLint)
- Comprehensive error handling and validation

## 🔒 Security Features

- **JWT Authentication** with access/refresh token rotation
- **Password Hashing** using bcrypt
- **Rate Limiting** to prevent abuse
- **Input Validation** using Zod schemas
- **CORS Protection**
- **Helmet** for security headers
- **SQL Injection Prevention** via Prisma ORM

## 📊 Database Schema

The application uses PostgreSQL with the following main entities:
- **Users**: Student, counsellor, and admin accounts
- **Profiles**: Extended user profile information
- **Sessions**: Authentication sessions
- **Assessments**: Career assessment templates
- **Submissions**: User assessment responses and results
- **Careers**: Career path definitions
- **Resources**: Educational content and materials
- **Appointments**: Scheduled counselling sessions
- **Chats/Messages**: Real-time counselling conversations
- **Insights**: AI-generated personalized recommendations

## 🔄 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `POST /api/v1/auth/refresh` - Refresh access token
- `GET /api/v1/auth/verify` - Verify token

### Assessments
- `GET /api/v1/assessments` - Get all assessments
- `GET /api/v1/assessments/:id` - Get specific assessment
- `POST /api/v1/assessments/:id/submit` - Submit assessment
- `GET /api/v1/assessments/submissions` - Get user submissions

### Users
- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update user profile
- `POST /api/v1/users/avatar` - Upload avatar

### Admin (Protected)
- `GET /api/v1/admin/assessments/submissions` - Get all submissions
- `GET /api/v1/admin/users` - Get all users
- `GET /api/v1/admin/stats` - Get system statistics

## 🎯 Key Features Implementation

### Career Matching Algorithm
- Multi-factor scoring system
- Skills assessment integration
- Interest alignment analysis
- Personality trait matching
- Market demand consideration

### Real-time Chat System
- Socket.io for instant messaging
- Room-based conversations
- Typing indicators
- Message history
- File sharing support

### Automated Insights
- Weekly personalized recommendations
- Progress tracking
- Skill gap analysis
- Career milestone notifications

## 🚀 Deployment

### Production Build
1. **Build frontend:**
   ```bash
   cd frontend && npm run build
   ```

2. **Build backend:**
   ```bash
   cd backend && npm run build
   ```

3. **Set up production environment:**
   - Configure production database
   - Set up Redis for caching
   - Configure email service
   - Set up SSL certificates

### Docker Deployment (Optional)
```dockerfile
# Build multi-stage Dockerfile for both frontend and backend
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@careerguide.app or join our Discord community.

## 🙏 Acknowledgments

- Design inspiration from neuromorphic UI principles
- Career assessment methodologies from established psychological research
- Open source community for the amazing tools and libraries

---

**Built with ❤️ for career guidance and personal development**