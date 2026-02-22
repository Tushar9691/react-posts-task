import React, { useContext } from "react";
import { PostContext } from "./PostContext";
import Pagination from "./Pagination";
import "./styles.css";

const PostList = () => {
  const { posts, loading, currentPage, postsPerPage, deletePost } =
    useContext(PostContext);

  if (loading) return <h2>Loading...</h2>;

  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = posts.slice(indexOfFirst, indexOfLast);

  return (
    <>
      <div className="container">
        {currentPosts.map((post) => (
          <div className="card" key={post.id}>
            <div className="delete" onClick={() => deletePost(post.id)}>✖</div>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <div className="date">Mon, 21 Dec 2020 14:57 GMT</div>
            <img
              src={`https://picsum.photos/300/200?random=${post.id}`}
              alt="post"
            />
          </div>
        ))}
      </div>
      <Pagination />
    </>
  );
};

export default PostList;