import React, { useContext } from "react";
import { PostContext } from "./PostContext";

const Pagination = () => {
  const { posts, postsPerPage, currentPage, setCurrentPage } =
    useContext(PostContext);

  const totalPages = Math.ceil(posts.length / postsPerPage);

  return (
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          className={currentPage === index + 1 ? "active" : ""}
          onClick={() => setCurrentPage(index + 1)}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;