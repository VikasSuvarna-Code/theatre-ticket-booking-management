# 🎬 Theatre Ticket Booking Management System

A full-stack **Theatre Ticket Booking Management System** developed using **Java, Spring Boot, MySQL, HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript**.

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
- Dynamic frontend-backend communication using Fetch API.
- Handle invalid requests with appropriate error responses.

---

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
- Eclipse IDE
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git
- GitHub

---

## 🏗️ Project Architecture

The application follows a **four-layer architecture** to maintain separation of concerns, modularity, and maintainability.

```text
        Client / Frontend
                |
                v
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

### Architecture Components

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and REST API endpoints. |
| Service | Implements business logic, validation, and ticket price calculation. |
| Repository | Performs database operations using Spring Data JPA. |
| Entity | Represents booking data and maps it to the MySQL table. |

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
├── screenshots/
│   ├── 01-homepage.png
│   ├── 02-booking-creation.png
│   ├── 03-movie-report.png
│   ├── 04-database-schema.png
│   ├── 05-api-get-all-bookings.png
│   ├── 06-api-update-booking.png
│   ├── 07-api-delete-booking.png
│   ├── 08-date-report.png
│   ├── 09-customer-report.png
│   └── 10-backend-startup.png
│
├── .gitignore
├── pom.xml
└── README.md
```

---

## 🗄️ Database Configuration

**Database:** `theatre_booking_db`

**Table:** `theatre_bookings`

The application uses MySQL for persistent data storage and Spring Data JPA for database operations.

### Database Setup

Create the database in MySQL:

```sql
CREATE DATABASE theatre_booking_db;
```

Select the database:

```sql
USE theatre_booking_db;
```

Verify the generated table:

```sql
SHOW TABLES;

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

The primary key is automatically generated, and booking records are persisted through Spring Data JPA.

---

## ⚙️ Application Configuration

Configure the database connection in:

`src/main/resources/application.properties`

```properties
spring.application.name=theatre-ticket-booking
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/theatre_booking_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

**Important:**

- Ensure that your MySQL server is running on the configured port.
- Set the `DB_PASSWORD` environment variable to your MySQL password.
- Do not commit database passwords or other sensitive credentials to GitHub.

---

## 💰 Ticket Price Calculation

The fixed ticket price is:

**₹150 per seat**

The application automatically calculates the total booking amount using the following formula:

```text
Total Amount = Seats Booked × Ticket Price
```

**Example:**

```text
Seats Booked = 3
Ticket Price = ₹150

Total Amount = 3 × 150
             = ₹450
```

The calculation is performed by the backend service layer, ensuring that the total amount is calculated automatically rather than relying on user-provided values.

---

## 🔗 REST API Documentation

**Base URL (Local):**

```text
http://localhost:8080/api/v1/theatre-bookings
```

### 1. Booking CRUD Operations

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/theatre-bookings` | Retrieve all bookings |
| GET | `/api/v1/theatre-bookings/{id}` | Retrieve booking by ID |
| POST | `/api/v1/theatre-bookings` | Create a new booking |
| PUT | `/api/v1/theatre-bookings/{id}` | Update an existing booking |
| DELETE | `/api/v1/theatre-bookings/{id}` | Delete a booking |

### 2. Booking Report Operations

The application supports three filtered report operations as specified in the project requirements.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/theatre-bookings/reports/date?showDate=2026-12-01` | Generate report by show date |
| GET | `/api/v1/theatre-bookings/reports/movie?movieName=Avatar` | Generate report by movie name |
| GET | `/api/v1/theatre-bookings/reports/customer?customerName=Vikas` | Generate report by customer name |

### 3. Sample JSON Request

**POST – Create Booking**

```json
{
  "customerName": "Vikas",
  "movieName": "Avatar",
  "showDate": "2026-12-01",
  "showTime": "18:30",
  "seatsBooked": 3
}
```

The backend automatically calculates `totalAmount` based on the number of seats booked and the fixed ticket price.

---

## ✅ Validation and Error Handling

The application implements validation on both the frontend and backend to maintain data integrity.

### Frontend Validation

- Customer name is required.
- Movie name is required.
- Show date is required and cannot be in the past.
- Show time must follow the 24-hour format.
- Number of seats must be greater than zero.
- Booking details are validated before submitting requests.

### Backend Validation

- Validates required booking fields.
- Ensures the number of seats is greater than zero.
- Validates show time format.
- Calculates the total booking amount automatically.
- Handles invalid booking requests with appropriate error responses.

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully |
| 201 Created | New booking created successfully |
| 400 Bad Request | Invalid booking details |
| 404 Not Found | Booking not found |

---

## ▶️ How to Run the Project Locally

### Prerequisites

Install the following software:

- Java JDK
- Maven
- MySQL Server
- IntelliJ IDEA or another Java IDE
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/VikasSuvarna-Code/theatre-ticket-booking-management.git
```

### Step 2: Open the Project

Open the cloned project in IntelliJ IDEA.

Allow Maven to download and configure the required dependencies.

### Step 3: Configure MySQL

1. Start your MySQL server.
2. Create the database `theatre_booking_db`.
3. Configure the database credentials in `application.properties`.
4. Set the `DB_PASSWORD` environment variable in the application Run Configuration.

### Step 4: Run the Spring Boot Application

Run the main application class:

```text
TheatreTicketBookingManagementApplication.java
```

The backend starts at:

```text
http://localhost:8080
```

### Step 5: Open the Frontend

Open the following URL in your browser:

```text
http://localhost:8080/
```

The CineBook theatre ticket booking interface will be displayed.

---

## 📸 Project Screenshots

### 1. CineBook Homepage

![Homepage](screenshots/01-homepage.png)

### 2. Booking Creation

![Booking Creation](screenshots/02-booking-creation.png)

### 3. Movie Report

![Movie Report](screenshots/03-movie-report.png)

### 4. Database Schema

![Database Schema](screenshots/04-database-schema.png)

### 5. GET All Bookings

![GET API](screenshots/05-api-get-all-bookings.png)

### 6. Update Booking

![Update API](screenshots/06-api-update-booking.png)

### 7. Delete Booking

![Delete API](screenshots/07-api-delete-booking.png)

### 8. Date Report

![Date Report](screenshots/08-date-report.png)

### 9. Customer Report

![Customer Report](screenshots/09-customer-report.png)

### 10. Backend Startup

![Backend Startup](screenshots/10-backend-startup.png)

---

## 👨‍💻 Developer

**Name:** Vikas Suvarna  
**USN:** 4AL24CS219 
**Branch:** Computer Science and Engineering  
**College:** Alva's Institute of Engineering and Technology

- GitHub: [VikasSuvarna-Code](https://github.com/VikasSuvarna-Code)
- LinkedIn: [Vikas Suvarna](https://linkedin.com/in/vikas-suvarna-20757a328/)

---

## 📌 Project Information

| Category | Details |
|---|---|
| Project Name | Theatre Ticket Booking Management System |
| Project Type | Full-Stack REST API Mini Project |
| Backend | Java Spring Boot |
| Frontend | HTML5, CSS3, Bootstrap 5, JavaScript |
| Database | MySQL |
| ORM | Hibernate / Spring Data JPA |
| Architecture | Four-Layer Architecture |
| API Style | RESTful APIs |
| Deployment | Railway |

---

⭐ If you find this project useful, feel free to explore the repository and the live application.
