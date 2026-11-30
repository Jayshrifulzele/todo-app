# React Todo App

A todo app built with React and Vite.

## Features
- Add, edit and delete tasks
- Mark tasks as completed
- Filter: All / Active / Completed
- Task counter and "Clear completed"
- Tasks are saved in localStorage
- Mobile-friendly layout

## Run it
Install Node.js (a current LTS version), then:

    npm install
    npm run dev

Open the link shown in the terminal (usually http://localhost:5173).

## Folder structure
    src/
      main.jsx                  starts the app
      App.jsx                   state and todo functions
      index.css                 styles
      components/TodoForm.jsx   add a task
      components/TodoFilter.jsx filter buttons
      components/TodoList.jsx   list of tasks
      components/TodoItem.jsx   one task (check, edit, delete)
      hooks/useLocalStorage.js  saves tasks in the browser

## React concepts used
Components, props, useState, useEffect, a custom hook, controlled forms,
list rendering with keys, and conditional rendering.


## Screenshots

### Home Page
![Todo App Home](./screenshots/home.png)

### Completed Tasks
![Completed Tasks](./screenshots/completed.png)

### Filter View
![Todo Filter](./screenshots/active.png)