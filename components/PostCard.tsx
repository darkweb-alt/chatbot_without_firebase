
import React, { useState } from 'react';
import { Post } from '../types';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const MegaphoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.5 3.5C14.5 2.67 13.83 2 13 2H5C4.17 2 3.5 2.67 3.5 3.5V11.5C3.5 12.33 4.17 13 5 13H13C13.83 13 14.5 12.33 14.5 11.5V3.5M12.03 15.5C12.33 15.5 12.59 15.61 12.78 15.8L13.97 16.97C14.53 17.53 14.28 18.5 13.54 18.5H11V21C11 21.55 10.55 22 10 22H8C7.45 22 7 21.55 7 21V18.5H4.46C3.72 18.5 3.47 17.53 4.03 16.97L5.22 15.8C5.41 15.61 5.67 15.5 5.97 15.5H12.03M19 8C20.1 8 21 8.9 21 10V14C21 15.1 20.1 16 19 16H18V8H19Z" />
    </svg>
);
const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
    </svg>
);
const CommentIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20,2H4C2.9,2,2,2.9,2,4V22L6,18H20C21.1,18,22,17.1,22,16V4C22,2.9,21.1,2,20,2M20,16H5.2L4,17.2V4H20V16Z" />
    </svg>
);


const PostCard: React.FC<{ post: Post }> = ({ post }) => {
    const { user } = useAuth();
    const { toggleLike, addComment } = useData();
    const [commentText, setCommentText] = useState('');
    const hasLiked = user ? post.likes.includes(user.id) : false;

    const timeAgo = (dateString: string) => {
        const date = new Date(dateString);
        const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    };

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(commentText.trim() && user) {
            addComment(post.id, commentText, user);
            setCommentText('');
        }
    };

    const eventBorderStyle = post.isEvent ? 'border-l-4 border-indigo-500' : 'border-l-4 border-transparent';

    return (
        <div className={`bg-white rounded-lg shadow-sm border ${eventBorderStyle} dark:bg-gray-800 dark:border-gray-700`}>
            <div className="p-4">
                <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                         <div className="flex-shrink-0 w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-300">
                           {post.author.name.charAt(0)}
                         </div>
                        <div>
                            <p className="font-bold">{post.author.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</p>
                        </div>
                    </div>
                    {post.isEvent && (
                        <div className="flex items-center space-x-2 text-indigo-500">
                             <MegaphoneIcon className="w-5 h-5" />
                             <span className="text-sm font-semibold">EVENT</span>
                        </div>
                    )}
                </div>
                <p className="my-4 text-gray-800 whitespace-pre-wrap dark:text-gray-200">{post.content}</p>
            </div>
            {/* Interaction Bar */}
            <div className="flex justify-around px-4 py-2 border-t border-gray-200 dark:border-gray-700">
                <button
                    onClick={() => user && toggleLike(post.id, user.id)}
                    className={`flex items-center space-x-2 text-sm font-semibold transition-colors duration-200 ${hasLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-500'}`}
                >
                    <HeartIcon className="w-5 h-5" />
                    <span>{post.likes.length} Like{post.likes.length !== 1 ? 's' : ''}</span>
                </button>
                <div className="flex items-center space-x-2 text-sm font-semibold text-gray-500 dark:text-gray-400">
                    <CommentIcon className="w-5 h-5" />
                    <span>{post.comments.length} Comment{post.comments.length !== 1 ? 's' : ''}</span>
                </div>
            </div>
            {/* Comment Section */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <form onSubmit={handleCommentSubmit} className="flex space-x-2">
                    <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Write a comment..."
                        className="w-full px-3 py-2 text-sm bg-gray-100 border border-gray-300 rounded-full dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-full hover:bg-indigo-700 disabled:opacity-50" disabled={!commentText.trim()}>
                        Post
                    </button>
                </form>
                <div className="mt-4 space-y-3">
                    {post.comments.map(comment => (
                        <div key={comment.id} className="flex items-start space-x-3">
                             <div className="flex-shrink-0 w-8 h-8 text-sm bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-300">
                                {comment.author.name.charAt(0)}
                             </div>
                            <div className="flex-1 px-3 py-2 bg-gray-100 rounded-lg dark:bg-gray-700">
                                <p className="text-sm font-semibold">{comment.author.name}</p>
                                <p className="text-sm">{comment.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PostCard;
