# SLBFE Portal

A full-stack RESTful web application developed for the Sri Lanka Bureau of Foreign Employment (SLBFE) scenario. The system provides digital services for citizens, foreign companies, and SLBFE officers, including citizen registration, qualification updates, document uploads, candidate search, location updates, complaint submission, and officer complaint replies.

## Project Overview

The SLBFE Portal is designed to modernize the services of the Sri Lanka Bureau of Foreign Employment by providing a web API and client application for managing foreign employment-related activities.

The application includes:

- A RESTful API backend built with Node.js and Express.
- A React frontend built with Vite.
- SQLite database integration using Prisma ORM.
- JWT-based authentication.
- Role-based access control for citizens, officers, and companies.
- File upload support for citizen documents.
- Swagger API documentation.

## Main Features

### Citizen Features

- Register as a citizen.
- Login securely using email and password.
- Update qualifications.
- Upload documents such as CVs, passport copies, and certificates.
- Update current location using browser geolocation.
- Submit complaints to SLBFE officers.

### Officer Features

- Login as an officer.
- View citizen information by National ID.
- Verify citizen information.
- Deactivate citizen accounts when required.
- View citizen contact information.
- View submitted complaints.
- Reply to citizen complaints.

### Company Features

- Login as a company user.
- Search for candidates based on qualifications.
- View candidate details such as name, profession, qualifications, email, and verification status.

## Tech Stack

### Frontend

- React
- Vite
- React Router DOM
- Axios
- Tailwind CSS

### Backend

- Node.js
- Express.js
- Prisma ORM
- SQLite
- JWT
- Bcrypt.js
- Multer
- Swagger UI / Swagger JSDoc

## Project Structure

```text
WebDev_FinalAssessment/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── CitizenDashboard.jsx
│   │   │   ├── CompanyDashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── OfficerDashboard.jsx
│   │   │   └── Register.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── citizenController.js
│   │   │   └── complaintController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── upload.js
│   │   ├── routes/
│   │   │   ├── citizenRoutes.js
│   │   │   └── complaintRoutes.js
│   │   └── prisma.js
│   ├── index.js
│   └── package.json
│
└── README.md
