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

## Project Background

Students often apply for multiple internships and job opportunities simultaneously. However, keeping track of application dates, employer responses, interview schedules, and follow-up actions can become difficult.

CampusPath was developed as a focused solution to this problem.

## The Problem

Students may lose track of:
- Which companies they have applied to.
- The current status of each application.
- Upcoming interviews and follow-up dates.
- Actions required after submitting an application.

## Proposed Solution

CampusPath brings application information together in a single dashboard, helping students monitor their progress and identify their next actions.

## Design Approach

Rather than rebuilding an entire career platform, the project concentrates on one useful student workflow: application tracking.

The interface uses a simple navigation structure, clear status indicators, application summaries, and an accessible search and filtering experience.

## Technology Stack

- HTML5 – Page structure
- CSS3 – Responsive interface and styling
- JavaScript – Interactive functionality
- GitHub – Source code management
- GitHub Pages – Public hosting

## Limitations

This is a demonstration prototype. All student, company, and application information is fictional. Application additions and status changes are client-side demonstrations and are not connected to real employers or a database.

## Future Possibilities

- Persistent application records.
- Interview reminders and notifications.
- Student profile integration.
- Real internship and job opportunity connections.
More decription:
# CampusPath – Student Application Tracker
**A Handshake-Inspired Student Career Application Management Prototype**

CampusPath is a working prototype designed to address a common student challenge: managing multiple internship and job applications and keeping track of their progress.

The prototype provides a focused application-tracking dashboard where students can view their applications, monitor application statuses, search for opportunities, filter applications by progress, and add new applications.

The interface presents key information such as total applications, pending responses, interviews, and upcoming next steps in one organized view.

**Key Features:**
- Centralized student application dashboard.
- Application status tracking: Submitted, In Review, and Interview.
- Search and filter functionality.
- Ability to add new job and internship applications.
- Visual overview of application progress and next actions.

**How AI Was Used:**

AI tools were used to assist with interface design, HTML, CSS and JavaScript development, and documentation. The student problem, feature selection, and decision to focus on a single practical application-tracking workflow guided the project.

**Technical Implementation:**

Built using HTML, CSS, and JavaScript. The prototype uses fictional demonstration data and client-side interactions without requiring a backend or database. It is publicly hosted using GitHub Pages.

**Project Links:**

Live Prototype: https://sacra-tech.github.io/campuspath-student-application-tracker/

GitHub Repository: https://github.com/sacra-tech/campuspath-student-application-tracker

**Project Objective:**

To demonstrate how a small, focused improvement to a student career platform can make the job application journey more organized, transparent, and manageable.
