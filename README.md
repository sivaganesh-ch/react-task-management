# React Task Management App

A simple role-based task management application built with React, focusing on role-based access control (RBAC) and drag-and-drop interactions.

## Features

- **Role-Based Access**:
  - **Admin**: Create tasks, assign tasks via Drag-and-Drop, view all users.
  - **User**: View assigned tasks, mark tasks as completed.
- **Drag-and-Drop Interface**: Built using `react-dnd` for intuitive task assignment.
- **Data Persistence**: Uses `localStorage` to save tasks and users across sessions.
- **Responsive Design**: Mobile-friendly interface.

## Setup Instructions

1. **Prerequisites**: Ensure you have Node.js installed.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run the Application**:
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`.

## Default Credentials

Use the following credentials to test different roles:

| Role | Username | Password |
|------|----------|----------|
| **Admin** | `admin` | `admin123` |
| **User** | `user1` | `user123` |
| **User** | `user2` | `user123` |

## Project Structure

- `src/components`: UI Components (Dashboards, Moveable items).
- `src/contexts`: React Context for Authentication logic.
- `src/utils`: Helper functions for LocalStorage management.

## Technologies Used

- React 18
- react-dnd (Drag and Drop)
- uuid (Unique IDs)
- Vanilla CSS (Responsive)
