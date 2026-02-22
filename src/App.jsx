import React from "react";
import { PostProvider } from "./PostContext";
import PostList from "./PostList";

function App() {
  return (
    <PostProvider>
      <PostList />
    </PostProvider>
  );
}

export default App;