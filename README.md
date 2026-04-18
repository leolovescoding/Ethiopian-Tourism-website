# VisitEthiopia - Tourism Booking Platform

A full-stack tourism booking platform for Ethiopia featuring a React frontend and Spring Boot backend with JWT authentication, booking management, and favorites/wishlist functionality.

## 🏗️ Project Architecture

```
Travel/
├── frontend/ (React + Tailwind CSS + Vite)
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context (Auth)
│   │   ├── services/      # API services
│   │   └── ...
│   └── package.json
│
└── backend/ (Spring Boot + MySQL)
    ├── src/main/java/com/visitethiopia/
    │   ├── controller/    # REST API controllers
    │   ├── service/       # Business logic
    │   ├── repository/    # Data access layer
    │   ├── model/         # Entity classes
    │   ├── dto/           # Data transfer objects
    │   ├── security/      # JWT & Security config
    │   └── exception/     # Global exception handler
    └── pom.xml
```

## 🚀 Features

### Authentication System
- User registration and login
- JWT-based authentication
- Password hashing with BCrypt
- Role-based access control (USER, ADMIN)
- Protected routes on frontend

### Destinations Module
- Browse all destinations
- Search and filter by category
- Detailed destination pages
- Admin CRUD operations (admin only)

### Booking System
- Create bookings with date selection
- View booking history
- Cancel bookings
- Booking status tracking (PENDING, CONFIRMED, CANCELLED, COMPLETED)

### Favorites/Wishlist
- Add/remove destinations from favorites
- View saved destinations
- Quick access to wishlist from dashboard

### User Dashboard
- View profile information
- Manage bookings
- Access wishlist
- Booking status overview

## 🛠️ Technology Stack

### Frontend
- React 19
- Tailwind CSS 4
- React Router 7
- Axios for HTTP requests
- Context API for state management
- Vite for build tooling

### Backend
- Spring Boot 3.2
- Spring Security with JWT
- Spring Data JPA
- MySQL Database
- Lombok for boilerplate reduction
- Maven for dependency management

## 📋 Prerequisites

- Node.js 18+ and npm
- Java 17+
- Maven 3.6+
- MySQL 8.0+

## ⚙️ Setup Instructions

### 1. Database Setup

Create MySQL database:
```sql
CREATE DATABASE tourism_db;
```

Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/tourism_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Backend Setup

Navigate to backend directory:
```bash
cd backend
```

Build the project:
```bash
mvn clean install
```

Run the application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

Navigate to project root:
```bash
npm install
```

Start development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and get JWT token |

### Destinations (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/destinations` | Get all destinations |
| GET | `/api/destinations/{id}` | Get destination by ID |
| GET | `/api/destinations/search?keyword={keyword}` | Search destinations |
| GET | `/api/destinations/category/{category}` | Filter by category |

### Destinations (Admin Only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/destinations` | Create destination |
| PUT | `/api/destinations/{id}` | Update destination |
| DELETE | `/api/destinations/{id}` | Delete destination |

### Bookings (Authenticated)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings/my-bookings` | Get user's bookings |
| GET | `/api/bookings/{id}` | Get booking details |
| POST | `/api/bookings/{id}/cancel` | Cancel booking |

### Favorites (Authenticated)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/favorites/{destinationId}` | Add to favorites |
| DELETE | `/api/favorites/{destinationId}` | Remove from favorites |
| GET | `/api/favorites` | Get user's favorites |
| GET | `/api/favorites/check/{destinationId}` | Check if favorite |

## 🔐 Default Admin User

Create an admin user by directly inserting into the database:
```sql
INSERT INTO users (name, email, password, role, created_at, updated_at)
VALUES (
    'Admin User',
    'admin@visitethiopia.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjXdJdJ.uVvZQYgZt5j8qXl5YF5Cz2G', -- password: admin123
    'ADMIN',
    NOW(),
    NOW()
);
```

Or register a user and update role in database:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'your_email@example.com';
```

## 📁 Project Structure Details

### Backend Architecture
- **Controller Layer**: Handles HTTP requests and responses
- **Service Layer**: Contains business logic
- **Repository Layer**: Database access using Spring Data JPA
- **Security Layer**: JWT authentication and authorization
- **DTO Layer**: Data transfer between layers
- **Exception Handling**: Global exception handler for consistent error responses

### Frontend Architecture
- **Components**: Reusable UI components (Navbar, Hero, Footer, etc.)
- **Pages**: Route-level components (Home, Login, Dashboard, etc.)
- **Context**: AuthContext for global authentication state
- **Services**: API integration with Axios

## 🎯 Future Enhancements

- [ ] Email notifications for bookings
- [ ] Payment integration (Stripe/PayPal)
- [ ] Image upload to cloud storage (Cloudinary/AWS S3)
- [ ] Admin dashboard with analytics
- [ ] Reviews and ratings system
- [ ] Advanced search with filters
- [ ] Multi-language support
- [ ] Docker containerization
- [ ] CI/CD pipeline setup

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support, email support@visitethiopia.com or open an issue on GitHub.

---

**Happy Coding! 🎉**
