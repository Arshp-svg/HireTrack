# HireTrack – Job Application Tracker

HireTrack is a MERN stack web application that helps job seekers organize their job applications, track recruitment progress, and manage interviews and follow-ups from a single dashboard.

## Features

- **Dashboard:** View total applications, interviews, offers, and rejections.
- **Application Management:** Create, view, edit, and delete job application records.
- **Search:** Search applications by company name and job title.
- **Status Filtering:** Filter applications by recruitment status.
- **Application Details:** Store company, job title, location, job type, salary, job URL, application date, interview date, follow-up date, and notes.
- **Form Validation:** Validate required fields and prevent duplicate submissions while saving.
- **Responsive UI:** Clean dashboard layout with application management controls.
- **MongoDB Persistence:** Store application records in MongoDB.

## Technology Stack

### Frontend
- React.js
- Vite
- Axios
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

## Architecture

HireTrack follows a client-server architecture.

- **React Frontend:** Displays the dashboard, application form, search, and filtering controls.
- **Express REST API:** Handles application CRUD operations and API requests.
- **MongoDB Database:** Stores job application records.
- **Axios:** Connects the frontend to the backend API.

```text
React + Vite Frontend
        |
      Axios
        |
Express REST API
        |
    Mongoose
        |
     MongoDB
```

## Project Structure

```text
HireTrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── ApplicationForm.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```


## Application Screenshots

### Dashboard
![HireTrack Dashboard](screenshots/dashboard.png)

### Add Application
![Add Application Form](screenshots/add-application.png)

### Search and Filter
![Search and Filter](screenshots/search-filter.png)

### Edit Application
![Edit Application](screenshots/edit-application.png)



## Prerequisites

- Node.js and npm
- MongoDB local instance or MongoDB Atlas account
- Git

## Setup and Installation

### 1. Clone the repository

```bash
git clone https://github.com/Arshp-svg/HireTrack.git
cd HireTrack
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the application

Visit:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health |
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get an application by ID |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing and Verification

The following workflows have been manually verified during development:

- Backend API health check
- Create, retrieve, update, and delete applications through the REST API
- Dashboard statistics and empty state
- Create an application through the UI
- Search and status filtering
- Edit application details and status
- Delete an application with confirmation
- Form validation and unsaved changes confirmation
- Form submission loading state
- Date display and API configuration

## AI-Assisted Development

Code0 was used selectively during development for code review and development assistance.

Development activities included:

- Reviewing backend configuration, database connection handling, and error middleware.
- Reviewing frontend application management code for potential bugs and usability issues.
- Evaluating suggested improvements and manually implementing selected fixes.

Code0 suggestions were reviewed rather than blindly accepted. Changes were independently tested through the application, API requests, and manual workflow verification.

## Known Limitations

- The application currently supports a single shared application dataset without user authentication.
- Job application records are managed manually; there is no automatic job portal integration.
- Email and calendar reminders are not implemented.
- Deployment and hosted demo availability will be documented once configured.

## Future Improvements

- User authentication and personal application records
- Interview reminder notifications
- Analytics and application progress charts
- Resume and document attachment support

## Author

Developed as a full-stack MERN project.
