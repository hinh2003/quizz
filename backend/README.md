# Quuizzz Backend

Algorithm practice platform – review-based learning system.

## Overview

A scalable Node.js backend for managing algorithm practice tasks, user submissions, and peer reviews. Built with clean architecture principles and PostgreSQL.

## Project Structure

```
Backend/
├── src/
│   ├── routes/          # API endpoints
│   ├── controllers/      # Request handlers
│   ├── services/         # Business logic
│   ├── repositories/     # Data access
│   ├── middleware/       # Express middleware
│   ├── utils/            # Helpers & utilities
│   ├── types/            # JSDoc type definitions
│   └── index.js          # Server entry point
├── db/
│   ├── migrations/       # Knex migration files
│   └── seeds/            # Database seeds
├── .env.example          # Environment template
├── knexfile.js           # Knex configuration
└── package.json          # Dependencies
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Database

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Update with your PostgreSQL credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=quuizzz
DB_USER=postgres
DB_PASSWORD=your_password
```

### 3. Run Migrations

```bash
npm run migrate
```

This creates all core tables:

- `orgs` – Organizations
- `users` – User accounts
- `org_members` – Membership records
- `collections` – Task groupings
- `tags` – Categorization
- `tasks` – Algorithm problems
- `task_questions` – MCQ/free-response/coding questions
- `question_options` – MCQ choices
- `task_solution_parts` – Official solutions
- `submissions` – User submissions
- `submission_parts` – Submission components (idea, code)
- `submission_answers` – MCQ answers
- `reviews` – Reviewer feedback
- `review_comments` – Comments on submissions
- `attachments` – Files

## Development

```bash
npm run dev
```

Starts server on `http://localhost:3000`

## Database Schema

All tables use UUID primary keys and include `created_at` / `updated_at` timestamps.

**Enums** (via CHECK constraints):
- `users.role` – `user | reviewer | admin`
- `org_members.role` – `member | reviewer | admin`
- `tasks.difficulty` – `easy | medium | hard`
- `task_questions.type` – `mcq | free_response | coding`
- `task_solution_parts.type` – `markdown | code | file | link`
- `submissions.status` – `draft | pending_review | changes_requested | approved`
- `submission_parts.type` – `idea | code | explanation`
- `review_comments.target_type` – `idea | code | general`
- `review_comments.severity` – `info | warning | critical`

## Workflow

1. **Admin** creates Task with questions and solution parts
2. **User** submits answer (MCQ selection, code, explanation)
3. **Submission** enters `pending_review` state
4. **Reviewer** adds comments, approves or requests changes
5. **History** is preserved (version-aware submissions)

## API Endpoints

All endpoints are under `/api` prefix.

### Core Resources
- **Organizations**: `/orgs` – Create, list, get, update, delete
- **Users**: `/users` – Create, list, get, update, delete
- **Collections**: `/collections` – Task groupings by org
- **Tasks**: `/tasks` – Algorithm problems with questions
- **Submissions**: `/submissions` – User submissions with version tracking
- **Reviews**: `/reviews` – Reviewer feedback and comments

See [API.md](./API.md) for complete endpoint documentation.

## Running the Server

```bash
npm run dev          # Development with hot-reload
npm start            # Production
```

Server listens on `http://localhost:3000` by default.

## Testing Endpoints

```bash
# Create an organization
curl -X POST http://localhost:3000/api/orgs \
  -H "Content-Type: application/json" \
  -d '{"name":"Algorithm Practice","description":"Internal team"}'

# List organizations
curl http://localhost:3000/api/orgs

# Health check
curl http://localhost:3000/health
```

## TODO

- [ ] Implement authentication (JWT)
- [ ] Add request validation middleware
- [ ] Add user role-based access control
- [ ] Implement task question/option CRUD
- [ ] Implement submission parts CRUD
- [ ] Implement review comments CRUD
- [ ] Write comprehensive tests
- [ ] Add seed data for demo
- [ ] Implement pagination helpers
- [ ] Add logging middleware
