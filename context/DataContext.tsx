
import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { Post, Comment, User } from '../types';

// Mock initial data
const initialUser: User = { id: 'user_0', name: 'Admin', email: 'admin@srec.ac.in', isAdmin: true };
const studentUser: User = { id: 'user_1', name: 'Ravi Kumar', email: 'ravi@srec.ac.in', isAdmin: false };
const studentUser2: User = { id: 'user_2', name: 'Priya Sharma', email: 'priya@srec.ac.in', isAdmin: false };


const initialPosts: Post[] = [
    {
        id: 'post_1',
        author: initialUser,
        content: "🎉 Welcome to SREC Connect! The annual cultural festival 'AURA 2024' is scheduled for next month. Get ready for a week of exciting events, workshops, and performances. More details to follow!",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        likes: [studentUser.id],
        comments: [
            { id: 'comment_1', author: studentUser, text: "So excited for this!", createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString() }
        ],
        isEvent: true,
    },
    {
        id: 'post_2',
        author: studentUser,
        content: "Has anyone started studying for the DSA mid-term exams? Any tips on tackling the dynamic programming chapter would be greatly appreciated!",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        likes: [studentUser2.id, initialUser.id],
        comments: [
             { id: 'comment_2', author: studentUser2, text: "I found some great resources on YouTube. I can share the links in our study group.", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString() }
        ],
        isEvent: false,
    },
];


interface DataContextType {
    posts: Post[];
    addPost: (content: string, author: User, isEvent: boolean) => void;
    toggleLike: (postId: string, userId: string) => void;
    addComment: (postId: string, text: string, author: User) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        const storedPosts = localStorage.getItem('srec-posts');
        if (storedPosts) {
            setPosts(JSON.parse(storedPosts));
        } else {
            setPosts(initialPosts);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('srec-posts', JSON.stringify(posts));
    }, [posts]);

    const addPost = useCallback((content: string, author: User, isEvent: boolean) => {
        const newPost: Post = {
            id: `post_${Date.now()}`,
            content,
            author,
            isEvent,
            createdAt: new Date().toISOString(),
            likes: [],
            comments: [],
        };
        setPosts(prevPosts => [newPost, ...prevPosts]);
    }, []);

    const toggleLike = useCallback((postId: string, userId: string) => {
        setPosts(prevPosts =>
            prevPosts.map(post => {
                if (post.id === postId) {
                    const liked = post.likes.includes(userId);
                    const newLikes = liked
                        ? post.likes.filter(id => id !== userId)
                        : [...post.likes, userId];
                    return { ...post, likes: newLikes };
                }
                return post;
            })
        );
    }, []);

    const addComment = useCallback((postId: string, text: string, author: User) => {
        const newComment: Comment = {
            id: `comment_${Date.now()}`,
            text,
            author,
            createdAt: new Date().toISOString(),
        };
        setPosts(prevPosts =>
            prevPosts.map(post => {
                if (post.id === postId) {
                    return { ...post, comments: [...post.comments, newComment] };
                }
                return post;
            })
        );
    }, []);

    return (
        <DataContext.Provider value={{ posts, addPost, toggleLike, addComment }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = (): DataContextType => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
