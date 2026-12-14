# ✈ Airline Reservation System

<!-- A full-stack Airline Reservation System developed using Java Spring Boot, ReactJS, MySQL, Tailwind CSS, and React Router. -->
A full-stack Airline Reservation System built using Spring Boot, ReactJS, MySQL, Tailwind CSS, and React Router. The application supports separate User and Admin modules, flight search, booking management, and complete flight CRUD operations.

---

## 🚀 Features

### 👤 User Module

- User Registration
- User Login
- Search Flights
- View Available Flights
- Book Flights
- View My Bookings
- Cancel Bookings

### 🛠️ Admin Module

- Admin Login
- Add Flights
- Update Flights
- Delete Flights
- View All Flights

---

## 💻 Tech Stack

### Frontend

- ReactJS
- React Router DOM
- Axios
- Tailwind CSS
- Vite

### Backend

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL

---

## 📂 Project Architecture

### Backend

```text
Entity
  ↓
DTO
  ↓
Repository
  ↓
Service
  ↓
Controller
```

### Frontend

```text
Home
 ↓
Role Selection
 ↓
User / Admin
 ↓
Register / Login
 ↓
Flights / Dashboard
```

---

## 🔑 User Flow

```text
Home
 ↓
Get Started
 ↓
User Portal
 ↓
Register
 ↓
Login
 ↓
Search Flights
 ↓
Book Flight
 ↓
My Bookings
```

---

## 🔑 Admin Flow

```text
Home
 ↓
Get Started
 ↓
Admin Portal
 ↓
Login
 ↓
Admin Dashboard
 ↓
Add Flight
 ↓
Update Flight
 ↓
Delete Flight
```

---

## 📸 Screenshots

Screenshots will be added in future updates.

---

## 👨‍💻 Author

**Siva Sai Sumanth Pentakota**

- Java Full Stack Developer
- Spring Boot Developer
- ReactJS Developer

---

## ⚙️ How To Run

### Backend

```bash
mvn spring-boot:run
```

### Frontend

```bash
npm install
npm run dev
```

---

## 🌟 Future Enhancements

- JWT Authentication
- Spring Security
- Online Payment Gateway
- Email Notifications
- Flight Seat Selection
- Cloud Deployment