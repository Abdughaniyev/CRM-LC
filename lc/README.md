# CRM LC - Learning Center Customer Relationship Management System

A comprehensive CRM system built with NestJS for managing learning centers, including student enrollment, course management, attendance tracking, and grade management.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: Support for multiple user types (Students, Teachers, Admins, Head Office Admins)
- **Branch Management**: Multi-branch support for learning centers
- **Course Management**: Create and manage courses
- **Group Management**: Organize students into groups
- **Schedule Management**: Manage course schedules
- **Room Management**: Allocate and manage classroom resources
- **Attendance Tracking**: Track student attendance
- **Grade Management**: Record and manage student grades
- **API Documentation**: Interactive Swagger/OpenAPI documentation

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) (Node.js)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Authentication**: JWT (Passport.js)
- **API Documentation**: Swagger/OpenAPI
- **Security**: Helmet.js
- **Validation**: class-validator, class-transformer

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [PostgreSQL](https://www.postgresql.org/) (v12 or higher)

## 🔧 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd CRM_LC
   ```

2. **Navigate to the project directory**

   ```bash
   cd lc
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Set up environment variables**

   Create a `.env` file in the `lc` directory with the following variables:

   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   DB_NAME=crm_lc

   # Server Configuration
   PORT=3000
   BASE_URL=http://localhost:3000

   # JWT Configuration
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=24h
   ```

5. **Create the database**
   ```bash
   createdb crm_lc
   ```
   Or use your PostgreSQL client to create a database named `crm_lc`.

## 🏃 Running the Application

### Development Mode

```bash
npm run start:dev
```

The application will start in watch mode, automatically reloading on file changes.

### Production Mode

```bash
# Build the application
npm run build

# Run the production build
npm run start:prod
```

### Debug Mode

```bash
npm run start:debug
```

## 📚 API Documentation

Once the application is running, access the Swagger API documentation at:

```
http://localhost:3000/api-docs
```

The API is available at the base path:

```
http://localhost:3000/api/v1
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## 📁 Project Structure

```
lc/
├── src/
│   ├── modules/
│   │   ├── auth/              # Authentication module
│   │   ├── users/              # User management (students, teachers, admins)
│   │   ├── branches/           # Branch management
│   │   ├── courses/            # Course management
│   │   ├── course-schedule/    # Course scheduling
│   │   ├── groups/             # Group management
│   │   ├── group_students/     # Group-student relationships
│   │   ├── rooms/              # Room management
│   │   ├── attendance/         # Attendance tracking
│   │   ├── grades/             # Grade management
│   │   └── database/           # Database configuration
│   ├── common/                 # Shared utilities and decorators
│   ├── lib/                    # Library files
│   ├── app.module.ts           # Root application module
│   └── main.ts                 # Application entry point
├── dist/                       # Compiled output
├── test/                       # Test files
├── package.json
├── tsconfig.json
└── nest-cli.json
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. To access protected endpoints:

1. Register a new user or login:

   ```bash
   POST /api/v1/auth/register
   POST /api/v1/auth/log-in
   ```

2. Include the JWT token in the Authorization header:
   ```
   Authorization: Bearer <your-jwt-token>
   ```

## 🎯 Available Modules

- **Auth**: User registration and login
- **Users**: Manage students, teachers, admins, and head office admins
- **Branches**: Manage learning center branches
- **Courses**: Create and manage courses
- **Course Schedule**: Schedule courses and classes
- **Groups**: Organize students into groups
- **Group Students**: Manage student-group relationships
- **Rooms**: Manage classroom resources
- **Attendance**: Track student attendance
- **Grades**: Record and manage student grades

## 🛡️ Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Helmet.js for HTTP security headers
- CORS configuration
- Input validation with class-validator
- Role-based access control

## 📝 Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

## 🚢 Deployment

For production deployment:

1. Set `NODE_ENV=production` in your environment variables
2. Ensure `synchronize: false` in database configuration (use migrations instead)
3. Build the application: `npm run build`
4. Run the production build: `npm run start:prod`

## 📄 License

This project is private and unlicensed.

## 🤝 Contributing

This is a private project. Please contact the project maintainers for contribution guidelines.

## 📞 Support

For support and questions, please contact the development team.

---

Built with ❤️ using NestJS
