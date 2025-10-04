import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import PostCard from './PostCard';

const ProfilePage: React.FC = () => {
    const { user } = useAuth();
    const { posts } = useData();

    if (!user) {
        // This case should ideally not happen if the user is on this page
        return <p>Loading profile...</p>;
    }

    const userPosts = posts
        .filter(post => post.author.id === user.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div>
            <div className="p-6 mb-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                    <div className="flex-shrink-0 items-center justify-center w-24 h-24 text-5xl font-bold text-indigo-600 bg-gray-200 rounded-full dark:bg-gray-600 dark:text-indigo-300 flex">
                        {user.name.charAt(0)}
                    </div>
                    <div className="flex-grow">
                        <h2 className="text-3xl font-bold">{user.name}</h2>
                        <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                            {user.isAdmin ? 'Administrator' : 'Student'}
                        </p>
                    </div>
                </div>
            </div>

            <h3 className="mb-4 text-xl font-bold text-gray-800 dark:text-gray-200">Your Posts</h3>
            <div className="space-y-4">
                {userPosts.length > 0 ? (
                    userPosts.map(post => <PostCard key={post.id} post={post} />)
                ) : (
                    <div className="p-8 text-center text-gray-500 bg-white rounded-lg dark:bg-gray-800">
                        <p>You haven't posted anything yet. Share your thoughts on the feed!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;
