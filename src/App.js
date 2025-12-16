import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import LoginForm from './components/LoginForm';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import './App.css';

const Main = () => {
  const { user } = useAuth();

  if (!user) {
    return <LoginForm />;
  }

  return user.role === 'admin' ? <AdminDashboard /> : <UserDashboard />;
};

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <DndProvider backend={HTML5Backend}>
          <div className="app-container">
            <Main />
          </div>
        </DndProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
