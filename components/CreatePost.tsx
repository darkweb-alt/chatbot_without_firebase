
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const CreatePost: React.FC = () => {
    const [content, setContent] = useState('');
    const [isEvent, setIsEvent] = useState(false);
    const { user } = useAuth();
    const { addPost } = useData();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (content.trim() && user) {
            addPost(content, user, user.isAdmin ? isEvent : false);
            setContent('');
            setIsEvent(false);
        }
    };

    return (
        <div className="p-4 mb-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <form onSubmit={handleSubmit}>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={`What's on your mind, ${user?.name}?`}
                    className="w-full p-2 text-gray-900 bg-gray-100 border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 focus:ring-indigo-500 focus:border-indigo-500"
                    rows={3}
                />
                <div className="flex items-center justify-between mt-4">
                    {user?.isAdmin && (
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="is-event"
                                checked={isEvent}
                                onChange={(e) => setIsEvent(e.target.checked)}
                                className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 dark:focus:ring-indigo-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                            />
                            <label htmlFor="is-event" className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300">
                                Post as College Event
                            </label>
                        </div>
                    )}
                    <div className={user?.isAdmin ? '' : 'w-full text-right'}>
                        <button
                            type="submit"
                            disabled={!content.trim()}
                            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed dark:disabled:bg-indigo-800"
                        >
                            Post
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreatePost;
