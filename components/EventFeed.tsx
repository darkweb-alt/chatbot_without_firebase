
import React from 'react';
import { useData } from '../context/DataContext';
import PostCard from './PostCard';

const EventFeed: React.FC = () => {
    const { posts } = useData();

    // Filter for event posts and sort by date, newest first
    const eventPosts = [...posts]
        .filter(post => post.isEvent)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div>
            <div className="p-4 mb-4 text-center bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">Upcoming College Events</h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Stay updated with the latest happenings on campus.</p>
            </div>
            <div className="space-y-4">
                {eventPosts.length > 0 ? (
                    eventPosts.map(post => <PostCard key={post.id} post={post} />)
                ) : (
                    <div className="p-8 text-center text-gray-500 bg-white rounded-lg dark:bg-gray-800">
                        <p>No upcoming events posted yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventFeed;
