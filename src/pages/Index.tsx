import { useState } from "react";
import AuthPage from "@/components/Auth/AuthPage";
import Dashboard from "@/components/Dashboard/Dashboard";
import EmployeeManagement from "@/components/Employee/EmployeeManagement";
import Navigation from "@/components/Layout/Navigation";

const Index = () => {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (email) => {
    setUser(email);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  // If user is not logged in, show auth page
  if (!user) {
    return <AuthPage onLogin={handleLogin} />;
  }

  // Main application
  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        currentView={currentView}
        setCurrentView={setCurrentView}
        user={user}
        onLogout={handleLogout}
      />
      
      <main>
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'employees' && <EmployeeManagement />}
      </main>
    </div>
  );
};

export default Index;