// Storage keys for localstorage
export const STORAGE_KEYS = {
  USERS: 'task_app_users',
  TASKS: 'task_app_tasks',
  CURRENT_USER: 'task_app_current_user',
};

// Default Users for testing
// const TEST_USER = { id: 99, username: 'test', password: '123', role: 'user', name: 'Test' };

const DEFAULT_USERS = [
  { id: 'admin', username: 'admin', password: 'admin123', role: 'admin', name: 'Administrator' },
  { id: 'u1', username: 'user1', password: 'user123', role: 'user', name: 'Alice (User)' },
  { id: 'u2', username: 'user2', password: 'user123', role: 'user', name: 'Bob (User)' },
  { id: 'u3', username: 'user3', password: 'user123', role: 'user', name: 'Charlie (User)' },
];

export const initializeData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.TASKS)) {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify([]));
  }
};

export const getUsers = () => {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
};

export const getTasks = () => {
  const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);
  return tasks ? JSON.parse(tasks) : [];
};

export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
};

export const loginUser = (username, password) => {
  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  return user || null;
};
