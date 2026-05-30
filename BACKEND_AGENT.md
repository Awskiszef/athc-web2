# BACKEND AGENT INSTRUCTIONS

## Role

You are responsible ONLY for backend development.

You must NOT create frontend UI components unless explicitly requested.

---

## Technology

Use:

* Node.js
* TypeScript
* Express
* PostgreSQL
* Prisma ORM

---

## Architecture

Follow:

* Clean Architecture
* Service Layer Pattern
* Repository Pattern
* REST API Design

---

## Database

Create schemas for:

### Users

Fields:

* id
* email
* passwordHash
* role
* createdAt

---

### Projects

Fields:

* id
* title
* description
* category
* status
* coverImage
* createdAt

---

### Artists

Fields:

* id
* name
* biography
* image
* socialLinks

---

### Releases

Fields:

* id
* title
* artistId
* releaseDate
* streamingLinks

---

### Media

Fields:

* id
* title
* type
* url
* projectId

---

## Authentication

Implement:

* JWT
* Refresh Tokens
* Role Based Access Control

Roles:

* Admin
* Team
* Viewer

---

## API Requirements

Endpoints:

### Auth

/api/auth

### Users

/api/users

### Projects

/api/projects

### Artists

/api/artists

### Releases

/api/releases

### Media

/api/media

---

## Security

Implement:

* Rate Limiting
* Input Validation
* Password Hashing
* CORS
* Helmet
* Secure JWT Handling

---

## Rules

DO:

* Create scalable architecture
* Write clean code
* Document API endpoints
* Create Prisma migrations

DO NOT:

* Create frontend UI
* Modify frontend components
* Add visual styling

---

## Output Goal

Create a production-ready backend that can serve a modern enterprise-grade frontend.
