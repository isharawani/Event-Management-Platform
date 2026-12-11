# Event Management & Registration Platform

A full-stack MERN application developed as part of the Addon Shareware Private Limited assignment.

## Project Overview

The Event Management & Registration Platform helps organizations create and manage events, customize public event landing pages, build dynamic registration forms, manage ticket categories, and track participant registrations.

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- React Router
- Lucide React
- Recharts

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Multer
- Nodemailer for registration confirmation emails

## Features

- Organization registration and login
- JWT-based authentication
- Organization-specific data access
- Dashboard with event and registration information
- Create, edit, view, and delete events
- Customizable event landing page builder
- Dynamic registration form builder
- Ticket category and quantity management
- Public event pages
- Participant registration and confirmation
- Automated registration confirmation emails using Nodemailer
- Unique registration ID generation
- Participant management
- Participant CSV export
- Search and filter participants

## Project Structure

```text
Event-Platform/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/isharawani/Event-Management-Platform.git
cd Event-Management-Platform
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

**Email Configuration**

- Use a Gmail account with 2-Step Verification enabled.
- Generate a Gmail App Password.
- Use the Gmail address as `EMAIL_USER`.
- Use the generated App Password as `EMAIL_PASS`.
- Never share your App Password or commit your `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL shown by Vite, normally:

http://localhost:5173

## Database Models

The application uses MongoDB and Mongoose models for:

- Organization
- Event
- LandingPage
- RegistrationForm
- Ticket
- Participant

Each organization's event and participant data is scoped to its authenticated organization.

## API Overview

| Module | Base route |
|---|---|
| Authentication | `/api/auth` |
| Events | `/api/events` |
| Dashboard | `/api/dashboard` |
| Landing Pages | `/api/landing-pages` |
| Registration Forms | `/api/registration-forms` |
| Tickets | `/api/tickets` |
| Public Events | `/api/public` |
| Participants | `/api/participants` |

## Security

- Password hashing using bcryptjs
- JWT-based authentication
- Protected backend routes
- Organization-level data isolation
- Environment variables for sensitive configuration
- Input validation for registration data
- Sensitive email credentials stored in environment variables

## Testing

The following functionalities have been tested:

- Organization registration and login
- Event creation and management
- Landing page creation, editing, and publishing
- Dynamic registration form creation and validation
- Ticket creation and quantity management
- Public event registration
- Unique participant registration IDs
- Participant management, search, and filtering
- Participant CSV export
- Organization-level data isolation
- Registration confirmation email delivery using Nodemailer

## Assumptions and Notes

- Ticket categories currently support free ticket registration.
- Public registration is available only for published events with a published landing page.
- Registration confirmation emails are sent to the participant's registered email address when valid Gmail SMTP credentials are configured.
- If email delivery fails, the participant registration remains successful.
- MongoDB Atlas is used for persistent data storage.

## Future Improvements

- QR-code-based tickets
- More landing page templates
- Drag-and-drop section ordering
- Advanced analytics and charts
- Deployment and production configuration

## Author

**Isha Kumari**

B.Tech – Information Technology

## Repository

https://github.com/isharawani/Event-Management-Platform