# CRUD API Summary

## Implemented Endpoints

### Organizations (`/api/orgs`)
- `POST /orgs` – Create new organization
- `GET /orgs` – List all organizations
- `GET /orgs/:id` – Get organization by ID
- `GET /orgs/slug/:slug` – Get organization by slug
- `PUT /orgs/:id` – Update organization
- `DELETE /orgs/:id` – Delete organization

### Users (`/api/users`)
- `POST /users` – Create new user
- `GET /users` – List all users
- `GET /users/:id` – Get user by ID
- `GET /users/email` – Get user by email (query param: `?email=...`)
- `PUT /users/:id` – Update user
- `DELETE /users/:id` – Delete user

### Collections (`/api/collections`)
- `POST /collections` – Create new collection
- `GET /collections/org/:orgId` – List collections in organization
- `GET /collections/:id` – Get collection details
- `GET /collections/:id/with-tasks` – Get collection with all tasks
- `PUT /collections/:id` – Update collection
- `DELETE /collections/:id` – Delete collection

### Tasks (`/api/tasks`)
- `POST /tasks` – Create new task
- `GET /tasks/collection/:collectionId` – List tasks in collection
- `GET /tasks/:id` – Get task details
- `GET /tasks/:id/with-details` – Get task with questions and solutions
- `PUT /tasks/:id` – Update task
- `DELETE /tasks/:id` – Delete task

### Submissions (`/api/submissions`)
- `POST /submissions` – Create new submission
- `GET /submissions/task/:taskId` – List submissions for a task
- `GET /submissions/user/:userId` – List submissions by user
- `GET /submissions/status/:status` – List submissions by status
- `GET /submissions/:id` – Get submission details
- `GET /submissions/:id/with-parts` – Get submission with all parts
- `PUT /submissions/:id` – Update submission (change status, version)
- `DELETE /submissions/:id` – Delete submission

### Reviews (`/api/reviews`)
- `POST /reviews` – Create new review
- `POST /reviews/:id/score` – Give score to review (0-100)
- `GET /reviews/:id` – Get review details
- `GET /reviews/:id/with-comments` – Get review with all comments
- `GET /reviews` – List reviews (query: `?status=...`)
- `PUT /reviews/:id` – Update review (change status, summary, score)
- `DELETE /reviews/:id` – Delete review

### Tags (`/api/tags`)
- `POST /tags` – Create new tag
- `GET /tags/org/:orgId` – List tags in organization
- `GET /tags/:id` – Get tag details
- `GET /tags/:id/with-tasks` – Get tag with all tagged tasks
- `PUT /tags/:id` – Update tag
- `DELETE /tags/:id` – Delete tag

### Task Questions (`/api/task-questions`)
- `POST /task-questions` – Create new question
- `GET /task-questions/task/:taskId` – List questions for task
- `GET /task-questions/:id` – Get question details
- `GET /task-questions/:id/with-options` – Get question with all options
- `PUT /task-questions/:id` – Update question
- `DELETE /task-questions/:id` – Delete question

### Question Options (`/api/question-options`)
- `POST /question-options` – Create new option
- `GET /question-options/question/:questionId` – List options for question
- `GET /question-options/question/:questionId/correct` – Get correct answers only
- `GET /question-options/:id` – Get option details
- `PUT /question-options/:id` – Update option
- `DELETE /question-options/:id` – Delete option

### Task Tags (`/api/task-tags`)
- `POST /task-tags` – Add tag to task
- `DELETE /task-tags/:taskId/:tagId` – Remove tag from task
- `GET /task-tags/task/:taskId` – Get all tags for task
- `GET /task-tags/tag/:tagId` – Get all tasks with tag
- `POST /task-tags/:taskId/bulk-add` – Add multiple tags to task
- `POST /task-tags/:taskId/bulk-remove` – Remove multiple tags from task

### Submission Parts (`/api/submission-parts`)
- `POST /submission-parts` – Create new submission part
- `GET /submission-parts` – List parts for submission (query: `?submission_id=...`)
- `GET /submission-parts/:id` – Get submission part details
- `GET /submission-parts/:id/with-question` – Get part with question details
- `PUT /submission-parts/:id` – Update submission part
- `DELETE /submission-parts/:id` – Delete submission part

### Review Comments (`/api/review-comments`)
- `POST /review-comments` – Create new review comment
- `GET /review-comments` – List comments for review (query: `?review_id=...`)
- `GET /review-comments/:id` – Get comment details
- `GET /review-comments/:id/with-part` – Get comment with submission part
- `PUT /review-comments/:id` – Update comment
- `DELETE /review-comments/:id` – Delete comment

## Architecture

### Layers
1. **Routes** (`src/routes/`) – HTTP endpoint definitions
2. **Controllers** (`src/controllers/`) – Request handlers
3. **Services** (`src/services/`) – Business logic & validation
4. **Repositories** (`src/repositories/`) – Data access
5. **Database** (`src/utils/database.js`) – Knex connection

### Key Features
- Clean separation of concerns
- Async/await pattern
- Error handling with custom AppError
- UUID primary keys
- Timestamp tracking (created_at, updated_at)
- Version tracking for submissions
- Audit trail for reviews
- **Score system for reviews (0-100)** – NEW
- Submission part tracking with flexible metadata
- Review comments with severity levels

## Error Handling

All errors return JSON format:
```json
{
  "error": "Description of the error"
}
```

Common status codes:
- `201` – Resource created
- `400` – Bad request (validation error)
- `404` – Resource not found
- `409` – Conflict (e.g., duplicate email)
- `500` – Server error

## Data Validation

Validation occurs in the service layer:
- Required fields checked
- Enum values validated (roles, statuses, difficulties)
- Foreign key existence verified
- Slug uniqueness enforced
- Email uniqueness enforced
