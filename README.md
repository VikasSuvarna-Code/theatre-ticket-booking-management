# 🎬 Theatre Ticket Booking Management System

A full-stack Theatre Ticket Booking Management System developed using **Java Spring Boot, MySQL, HTML, CSS, Bootstrap 5, and JavaScript**.

The application provides REST APIs for managing theatre ticket bookings, calculating ticket prices, and generating booking reports. It also includes a responsive web interface that communicates with the backend using JavaScript Fetch API.

---

## 🌐 Live Demo

**Experience the deployed application here:**

🔗 [CineBook – Live Application](https://theatre-ticket-booking-management-production-45bc25ea.up.railway.app/)

**Deployment Platform:** Railway

---

## 🚀 Features

- Create new theatre ticket bookings.
- View all bookings.
- Retrieve a booking using its ID.
- Update existing bookings.
- Delete bookings with confirmation.
- Generate booking reports by:
  - Show date
  - Movie name
  - Customer name
- Automatically calculate the total ticket amount.
- Validate booking details on both frontend and backend.
- Store booking information in a MySQL database.
- Responsive user interface using Bootstrap 5.

---

**Keep the rest of your existing README unchanged.**

## 🛠️ Technologies Used

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- Vanilla JavaScript
- Fetch API

### Development Tools
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git
- GitHub

---

## 🏗️ Project Architecture

The application follows a four-layer architecture:

```text
Controller Layer
       |
       v
Service Layer
       |
       v
Repository Layer
       |
       v
Entity Layer
       |
       v
MySQL Database
```

### Project Structure

```text
theatre-ticket-booking-management/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/theatreticketbookingmanagement/
│       │       ├── controller/
│       │       ├── entity/
│       │       ├── exception/
│       │       ├── repository/
│       │       ├── service/
│       │       │   └── impl/
│       │       └── TheatreTicketBookingManagementApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/
│           │   │   └── style.css
│           │   ├── js/
│           │   │   └── app.js
│           │   └── index.html
│           │
│           └── application.properties
│
├── .gitignore
├── pom.xml
└── README.md
```

---

## 🗄️ Database Configuration

**Database:** `theatre_booking_db`

**Table:** `theatre_bookings`

The application uses MySQL with Spring Data JPA.

### Database Setup

Create the database in MySQL:

```sql
CREATE DATABASE theatre_booking_db;
```

Select the database and verify the table:

```sql
USE theatre_booking_db;

DESCRIBE theatre_bookings;
```

### Table Structure

| Column | Data Type | Constraint |
|---|---|---|
| bookingid | INT | Primary Key, Auto Increment |
| customer_name | VARCHAR(100) | NOT NULL |
| movie_name | VARCHAR(100) | NOT NULL |
| seats_booked | INT | NOT NULL |
| show_date | DATE | NOT NULL |
| show_time | VARCHAR(20) | NOT NULL |
| total_amount | DECIMAL(10,2) | NOT NULL |

---

## ⚙️ Application Configuration

Configure your database connection in:

`src/main/resources/application.properties`

```properties
spring.application.name=theatre-ticket-booking
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3305/theatre_booking_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

**Important:** Set the `DB_PASSWORD` environment variable to your MySQL password in your IDE's Run Configuration. Do not commit database passwords or other secrets to GitHub.

---

## 💰 Ticket Price Calculation

The fixed ticket price is:

**₹150 per seat**

The application automatically calculates the total booking amount using:

```text
Total Amount = Seats Booked × Ticket Price
```

Example:

```text
Seats Booked = 3
Ticket Price = ₹150

Total Amount = 3 × 150
             = ₹450
```

---

## 🔗 REST API Endpoints

**Base URL:**

```text
http://localhost:8080/api/v1/theatre-bookings
```

### Booking Operations

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/theatre-bookings` | Retrieve all bookings |
| GET | `/api/v1/theatre-bookings/{id}` | Retrieve booking by ID |
| POST | `/api/v1/theatre-bookings` | Create a new booking |
| PUT | `/api/v1/theatre-bookings/{id}` | Update an existing booking |
| DELETE | `/api/v1/theatre-bookings/{id}` | Delete a booking |

### Report Operations

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/theatre-bookings/reports/date?showDate=2026-12-01` | Generate report by show date |
| GET | `/api/v1/theatre-bookings/reports/movie?movieName=Avatar` | Generate report by movie name |
| GET | `/api/v1/theatre-bookings/reports/customer?customerName=Vikas` | Generate report by customer name |

### Sample JSON Request

```json
{
  "customerName": "Vikas",
  "movieName": "Avatar",
  "showDate": "2026-12-01",
  "showTime": "18:30",
  "seatsBooked": 3
}
```

The backend automatically calculates `totalAmount`.

---

## ✅ Validation

The application implements frontend and backend validation.

- Customer name is required.
- Movie name is required.
- Show date is required and cannot be in the past.
- Show time must follow the 24-hour format.
- Number of seats must be greater than zero.
- Total amount is calculated automatically.
- Invalid requests are handled with appropriate error responses.

---

## ▶️ How to Run the Project

### Prerequisites

- Java JDK
- Maven
- MySQL Server
- IntelliJ IDEA or another Java IDE

### Step 1: Clone the Repository

```bash
git clone https://github.com/VikasSuvarna-Code/theatre-ticket-booking-management.git
```

### Step 2: Open the Project

Open the cloned project in IntelliJ IDEA.

### Step 3: Configure MySQL

- Start your MySQL server.
- Create the database `theatre_booking_db`.
- Configure the `DB_PASSWORD` environment variable in the application Run Configuration.

### Step 4: Run the Spring Boot Application

Run the main application class:

`TheatreTicketBookingManagementApplication.java`

The backend starts at:

```text
http://localhost:8080
```

### Step 5: Open the Frontend

Open the following URL in your browser:

```text
http://localhost:8080/
```

The CineBook booking interface will be displayed.

---

## 📸 Project Screenshots

### CineBook Homepage
![Homepage](screenshots/01-homepage.png)

### Booking Creation
![Booking Creation](screenshots/02-booking-creation.png)

### Movie Report
![Movie Report](screenshots/03-movie-report.png)

### Database Schema
![Database Schema](screenshots/04-database-schema.png)

### GET All Bookings
![GET API](screenshots/05-api-get-all-bookings.png)

### Update Booking
![Update API](screenshots/06-api-update-booking.png)

### Delete Booking
![Delete API](screenshots/07-api-delete-booking.png)

### Date Report
![Date Report](screenshots/08-date-report.png)

### Customer Report
![Customer Report](screenshots/09-customer-report.png)

### Backend Startup
![Backend Startup](screenshots/10-backend-startup.png)
## 👨‍💻 Developer

**Vikas Suvarna**

Computer Science and Engineering

GitHub: [VikasSuvarna-Code](https://github.com/VikasSuvarna-Code)

LinkedIn: [Vikas Suvarna](https://linkedin.com/in/vikas-suvarna-20757a328/)

---

## 📌 Project Information

**Project Name:** Theatre Ticket Booking Management System

**Project Type:** Full-Stack REST API Mini Project

**Backend:** Java Spring Boot

**Database:** MySQL

**Frontend:** HTML, CSS, Bootstrap 5, JavaScript

---

⭐ If you find this project useful, feel free to explore the repository.
