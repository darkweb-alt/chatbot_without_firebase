
import React from 'react';
import { useData } from '../context/DataContext';
import PostCard from './PostCard';

const PostFeed: React.FC = () => {
    const { posts } = useData();

    // Sort posts by date, newest first
    const sortedPosts = [...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div className="space-y-4">
            {sortedPosts.length > 0 ? (
                sortedPosts.map(post => <PostCard key={post.id} post={post} />)
            ) : (
                <div className="p-8 text-center text-gray-500 bg-white rounded-lg dark:bg-gray-800">
                    <p>No posts yet. Be the first to share something!</p>
                </div>
            )}
        </div>
    );
};

export default PostFeed;
