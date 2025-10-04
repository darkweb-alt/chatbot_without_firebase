import React, { useState } from 'react';
import Header from './Header';
import CreatePost from './CreatePost';
import PostFeed from './PostFeed';
import EventFeed from './EventFeed';
import ProfilePage from './ProfilePage';

type View = 'feed' | 'events' | 'profile';

const HomePage: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>('feed');

    return (
        <div className="flex flex-col items-center w-full min-h-screen">
            <Header currentView={currentView} setCurrentView={setCurrentView} />
            <main className="w-full max-w-2xl px-4 py-8 mt-16">
                {currentView === 'feed' && (
                    <>
                        <CreatePost />
                        <PostFeed />
                    </>
                )}
                {currentView === 'events' && <EventFeed />}
                {currentView === 'profile' && <ProfilePage />}
            </main>
        </div>
    );
};

export default HomePage;