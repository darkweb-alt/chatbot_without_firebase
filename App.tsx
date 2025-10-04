
import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import Chatbot from './components/Chatbot';

const AppContent: React.FC = () => {
    const { user } = useAuth();

    return user ? <HomePage /> : <AuthPage />;
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <DataProvider>
                <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
                    <AppContent />
                    <Chatbot />
                </div>
            </DataProvider>
        </AuthProvider>
    );
};

export default App;
