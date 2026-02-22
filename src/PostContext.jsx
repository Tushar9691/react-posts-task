import React, { createContext, useState, useEffect } from "react";

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => {
          setPosts(data);
          setLoading(false);
        });
    }, 5000);
  }, []);

  const deletePost = (id) => {
    const updated = posts.filter(post => post.id !== id);
    setPosts(updated);
  };

  return (
    <PostContext.Provider value={{
      posts,
      loading,
      currentPage,
      setCurrentPage,
      postsPerPage,
      deletePost
    }}>
      {children}
    </PostContext.Provider>
  );
};