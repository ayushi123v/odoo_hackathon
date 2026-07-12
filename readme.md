# AssetFlow - Enterprise Asset & Resource Management System

## Overview

AssetFlow is a full-stack Enterprise Asset & Resource Management System developed as part of the Odoo Hackathon. The platform helps organizations digitally manage their assets, employees, departments, shared resources, maintenance requests, audits, and reports from a single centralized system.

Instead of relying on spreadsheets and manual record keeping, AssetFlow provides a secure and scalable solution that improves asset visibility, streamlines resource allocation, and enhances operational efficiency.

---

## Problem Statement

Many organizations still rely on manual processes for tracking company assets and shared resources. This often results in:

- Lost or untracked assets
- Duplicate asset allocation
- Difficult maintenance tracking
- Resource booking conflicts
- Time-consuming audits
- Limited visibility into asset utilization

AssetFlow addresses these challenges by providing an integrated enterprise management platform.

---

## Features

- Secure Authentication using JWT
- Role-Based Access Control (RBAC)
- Department Management
- Employee Management
- Asset Registration
- Asset Allocation & Transfers
- Shared Resource Booking
- Maintenance Request Management
- Asset Audit & Verification
- Reports & Analytics
- Notifications
- QR Code Support
- AI Asset Assistant (Future Scope)

---

## User Roles

### Admin

- Manage users
- Manage departments
- Manage categories
- Register assets
- View reports
- Conduct audits
- Monitor complete system

### Asset Manager

- Register assets
- Allocate assets
- Approve transfers
- Handle maintenance
- Generate reports

### Department Head

- Manage department assets
- Approve department requests
- View department reports

### Employee

- View assigned assets
- Book shared resources
- Raise maintenance requests
- Track booking history

---

# System Architecture

```text
                    +----------------------+
                    |      React.js        |
                    |     Frontend UI      |
                    +----------+-----------+
                               |
                         REST API (Axios)
                               |
                               v
                    +----------------------+
                    |    Express.js API    |
                    | Authentication       |
                    | Controllers          |
                    | Services             |
                    +----------+-----------+
                               |
                          Prisma ORM
                               |
                               v
                    +----------------------+
                    |    PostgreSQL DB     |
                    +----------------------+
```

---

# Project Structure

```text
AssetFlow
│
├── client/
│   ├── public/
│   ├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── context/
│   ├── hooks/
│   ├── utils/
│   ├── routes/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── validations/
│   │   ├── utils/
│   │   ├── jobs/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── ER_Diagram.png
│
└── README.md
```

---

# Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios

## Backend

- Node.js
- Express.js
- Prisma ORM
- JWT Authentication
- Bcrypt
- Multer
- Nodemailer

## Database

- PostgreSQL

## Version Control

- Git
- GitHub

---

# Database

The backend uses PostgreSQL with Prisma ORM.

Main entities include:

- User
- Department
- Category
- Asset
- Allocation
- Booking
- Maintenance
- Audit
- Notification

Prisma manages:

- Database schema
- Migrations
- Relationships
- Queries

---

# API Endpoints

## Authentication

```
POST   /auth/signup
POST   /auth/login
```

## Users

```
GET    /users
POST   /users
PUT    /users/:id
DELETE /users/:id
```

## Departments

```
GET    /departments
POST   /departments
PUT    /departments/:id
DELETE /departments/:id
```

## Categories

```
GET    /categories
POST   /categories
PUT    /categories/:id
DELETE /categories/:id
```

## Assets

```
GET    /assets
POST   /assets
PUT    /assets/:id
DELETE /assets/:id
```

## Allocation

```
POST   /allocation
POST   /transfer
POST   /return
```

## Booking

```
POST   /booking
GET    /booking
```

## Maintenance

```
POST   /maintenance
GET    /maintenance
```

## Audit

```
POST   /audit
GET    /audit
```

## Reports

```
GET    /reports
```

## Notifications

```
GET    /notifications
```

## AI

```
POST   /ai/chat
```

---

# Security Features

- JWT Authentication
- Role-Based Access Control
- Password Hashing using Bcrypt
- Protected Routes
- Input Validation
- Centralized Error Handling
- Secure File Upload Validation
- Parameterized Database Queries using Prisma
- CORS Protection
- Helmet Security Headers
- Rate Limiting

---

# Installation

## Clone Repository

```bash
git clone https://github.com/ayushi123v/odoo_hackathon.git
```

Move into the project directory.

```bash
cd odoo_hackathon
```

---

# Frontend Setup

Move to the client folder.

```bash
cd client
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

---

# Backend Setup

Open a new terminal.

```bash
cd server
```

Install dependencies.

```bash
npm install
```

Generate Prisma Client.

```bash
npx prisma generate
```

Run database migrations.

```bash
npx prisma migrate dev
```

Start the backend server.

```bash
npm run dev
```

---

# Environment Variables

Create a `.env` file inside the server folder.

```env
DATABASE_URL=

JWT_SECRET=

PORT=5000

EMAIL_USER=

EMAIL_PASS=
```

---

# Future Enhancements

- AI Asset Recommendation System
- Predictive Maintenance
- QR & Barcode Scanner
- Email Notifications
- Real-time Notifications
- Asset Depreciation Tracking
- Mobile Application
- Dashboard Analytics using Charts
- Inventory Forecasting

---

# Contributors

Developed as part of the Odoo Hackathon.

Contributors can clone the repository, create feature branches, submit pull requests, and collaborate using GitHub.

---

# License

This project was developed for educational and hackathon purposes.
