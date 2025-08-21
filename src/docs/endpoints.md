# API Endpoints

## Projects

- **GET /api/projects**
  - Retrieves a list of all projects.
  - **Response**: 200 OK

- **POST /api/projects**
  - Creates a new project.
  - **Request Body**: A JSON object containing project details.
  - **Response**: 201 Created

- **GET /api/projects/{id}**
  - Retrieves details of a project by ID.
  - **Response**: 200 OK

- **PUT /api/projects/{id}**
  - Updates a project by ID.
  - **Request Body**: A JSON object with updated project details.
  - **Response**: 200 OK

- **DELETE /api/projects/{id}**
  - Deletes a project by ID.
  - **Response**: 204 No Content

## Tasks

- **GET /api/tasks**
  - Retrieves a list of all tasks.
  - **Response**: 200 OK

- **POST /api/tasks**
  - Creates a new task.
  - **Request Body**: A JSON object containing task details.
  - **Response**: 201 Created

- **GET /api/tasks/{id}**
  - Retrieves details of a task by ID.
  - **Response**: 200 OK

- **PUT /api/tasks/{id}**
  - Updates a task by ID.
  - **Request Body**: A JSON object with updated task details.
  - **Response**: 200 OK

- **DELETE /api/tasks/{id}**
  - Deletes a task by ID.
  - **Response**: 204 No Content

## User Authentication

- **POST /api/auth/login**
  - Authenticates a user.
  - **Request Body**: A JSON object containing email and password.
  - **Response**: 200 OK

- **POST /api/auth/register**
  - Registers a new user.
  - **Request Body**: A JSON object containing user details.
  - **Response**: 201 Created