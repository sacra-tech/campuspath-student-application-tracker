# CampusPath — Student Application Tracker

A focused, Handshake-inspired prototype for one student problem: keeping track of internship and early-career applications, their status, and the next action.

## The change

Instead of redesigning an entire student career platform, this prototype focuses on one flow: **tracking applications after a student applies**. The student can review the pipeline, filter by status, search by role or company, add an application, and advance a sample application status.

## How to run

This is a static front-end prototype. No backend, database, API key, or build step is required.

1. Download or clone the repository.
2. Open `index.html` in a modern browser.
3. Or run `python -m http.server 8000` in this folder and open `http://localhost:8000`.

## How AI was used

AI tools were used to help explore the student problem, structure the interface, write and refine HTML/CSS/JavaScript, and draft this README. The product decision was to keep the scope to one application-tracking flow rather than attempt a full Handshake redesign. The design and interactions were reviewed as a prototype against that scope.

## One choice in the code

I used a static, client-side implementation with a small JavaScript array as the data source. This makes the prototype quick to run and inexpensive to host, while allowing the main interactions to work without a server. New applications and status changes are held in browser memory only and reset on refresh.

## Assumptions and made-up data

- All student, company, role, date, and application information is fictional demonstration data.
- The prototype does not connect to Handshake or any employer system.
- Adding an application and changing its status are local demo interactions; they do not submit a real job application.
- Authentication, persistent storage, notifications, messaging, and real employer responses are not included.

## Project structure

```text
campuspath-focused/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Deployment

Deploy this folder as a static website using Netlify, GitHub Pages, or another static host. Place `index.html` at the published site root. Add the final public URL here after deployment.
