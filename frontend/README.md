# Event Management & Registration Platform

A full-stack MERN web application developed as a take-home assignment for **Addon Shareware Private Limited**. The platform enables organizations to create and manage events, build customized public landing pages, design dynamic registration forms, manage free ticket categories, and track participant registrations.

## Project Overview

The Event Management Platform provides an end-to-end event creation and registration workflow:

- Organizations can register and log in securely.
- Organizations can create, edit, publish, and manage events.
- Each event has a customizable public landing page.
- Organizers can build dynamic registration forms.
- Participants can register for free ticket categories.
- Organizers can view, search, manage, and export participants.
- Organization data is isolated using server-side authentication and authorization.

## Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- CSS
- Recharts

### Backend
- Node.js
- Express.js
- REST API
- JSON Web Token (JWT)
- bcryptjs
- Multer
- Nodemailer

### Database
- MongoDB Atlas
- Mongoose

### Why MongoDB?
MongoDB was selected because its flexible document structure is suitable for dynamic event registration forms, customizable landing pages, ticket categories, and participant responses.

## Features Implemented

### 1. Organization Authentication
- Organization registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Logout functionality.
- Organization-level data access control.

### 2. Dashboard
- Event overview.
- Event statistics.
- Upcoming and past events.
- Recent registrations.
- Quick event creation.

### 3. Event Management
- Create and edit events.
- Event name, description, category, date, time, location, and organizer details.
- Publish and manage events.
- Unique public event URLs.

### 4. Landing Page Builder
- Custom event heading and description.
- Landing page templates.
- Editable sections such as About, Schedule, Speakers, Sponsors, Venue, FAQs, Contact, and Highlights.
- Section visibility controls.
- Theme color and font customization.
- Draft saving and publishing.

### 5. Dynamic Registration Form Builder
- Add and edit registration fields.
- Required and optional fields.
- Supported field types:
  - Short text
  - Long text
  - Email
  - Phone
  - Number
  - Dropdown
  - Radio
  - Checkbox
  - Date
- Custom dropdown and radio options.

### 6. Ticket Management
- Free ticket categories.
- Ticket quantity and capacity.
- Registration start and end dates.
- Ticket availability validation.
- Automatic prevention of registration when tickets are unavailable.

### 7. Public Event Registration
- Public event page accessible without organizer login.
- Dynamic registration form.
- Ticket selection.
- Participant validation.
- Unique registration ID generation.
- Registration confirmation page.

### 8. Participant Management
- View registered participants.
- Participant details.
- Search and filtering functionality.
- Participant cancellation.
- CSV export.

## Database Models

The application uses the following primary MongoDB collections:

| Model | Purpose |
|---|---|
| Organization | Stores organization details and authentication data |
| Event | Stores event information and organization ownership |
| LandingPage | Stores customizable event page content, sections, and theme |
| RegistrationForm | Stores dynamic form fields and validation settings |
| Ticket | Stores free ticket categories, quantity, and registration dates |
| Participant | Stores participant information, registration ID, ticket, and submitted responses |

### Relationships

- An Organization can create multiple Events.
- An Event has a LandingPage.
- An Event has a RegistrationForm.
- An Event can have multiple Tickets.
- An Event can have multiple Participants.
- Each Participant belongs to an Event and a selected Ticket.

All organizer-specific data access is enforced through server-side authorization.

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Event-Platform
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Environment Variables

The backend requires the following environment variables:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret key used for JWT authentication |

Never commit the `.env` file or expose database credentials.

## Test Credentials

Add the credentials for a dedicated test organization account before submitting the assignment.

| Field | Value |
|---|---|
| Organization Name | `<TEST_ORGANIZATION_NAME>` |
| Email | `<TEST_EMAIL>` |
| Password | `<TEST_PASSWORD>` |

Use a dedicated test account and avoid sharing personal or production credentials.

## API Overview

| Module | Endpoint Prefix |
|---|---|
| Authentication | `/api/auth` |
| Events | `/api/events` |
| Landing Pages | `/api/landing-pages` |
| Registration Forms | `/api/registration-forms` |
| Tickets | `/api/tickets` |
| Public Events & Registration | `/api/public` |
| Participants | `/api/participants` |
| Dashboard | `/api/dashboard` |

## Assumptions

- All event registrations and ticket categories are free.
- Payment gateway integration is not required.
- Each event is managed by one organization.
- Participants register through the public event page.
- Registration availability depends on ticket capacity and registration dates.
- Organizations can access only their own events and participants.

## Features Not Implemented / Known Limitations

The following optional features may not be included in the current version:

- Platform administrator panel.
- QR-code downloadable tickets.
- Drag-and-drop landing page section reordering.
- Registration analytics charts.
- Multiple event image gallery and promotional video.
- Advanced custom validation rules.
- Full production deployment.

Email confirmation functionality should be verified with the configured email provider before claiming it as completed.

## Future Improvements

- Admin panel for platform-wide management.
- QR-code ticket generation.
- Email confirmation and reminder automation.
- Advanced event analytics.
- Drag-and-drop landing page builder.
- Cloud image storage.
- Production deployment and automated testing.

## Assignment

**Organization:** Addon Shareware Private Limited  
**Project:** Event Management & Registration Platform  
**Type:** Full-Stack Take-Home Assignment  
**Stack:** MERN

