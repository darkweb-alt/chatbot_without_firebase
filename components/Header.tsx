import React from 'react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
    currentView: 'feed' | 'events' | 'profile';
    setCurrentView: (view: 'feed' | 'events' | 'profile') => void;
}


const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
    const { user, logout } = useAuth();

    const activeLinkClasses = "text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600";
    const inactiveLinkClasses = "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200";

    return (
        <header className="fixed top-0 left-0 right-0 z-10 w-full bg-white shadow-md dark:bg-gray-800">
            <div className="container flex items-center justify-between h-16 px-4 mx-auto max-w-7xl">
                <div className="flex items-center space-x-8">
                    <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                        SREC Connect
                    </h1>
                    <nav className="items-center hidden space-x-6 md:flex">
                        <button
                            onClick={() => setCurrentView('feed')}
                            className={`px-1 py-4 text-sm font-medium transition-colors duration-200 ${currentView === 'feed' ? activeLinkClasses : inactiveLinkClasses}`}
                        >
                            Feed
                        </button>
                        <button
                            onClick={() => setCurrentView('events')}
                            className={`px-1 py-4 text-sm font-medium transition-colors duration-200 ${currentView === 'events' ? activeLinkClasses : inactiveLinkClasses}`}
                        >
                            Events
                        </button>
                        <button
                            onClick={() => setCurrentView('profile')}
                            className={`px-1 py-4 text-sm font-medium transition-colors duration-200 ${currentView === 'profile' ? activeLinkClasses : inactiveLinkClasses}`}
                        >
                            Profile
                        </button>
                    </nav>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="hidden font-medium sm:block">
                        Welcome, {user?.name}
                    </span>
                    <button
                        onClick={logout}
                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;