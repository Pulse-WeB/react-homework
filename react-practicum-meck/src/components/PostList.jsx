import Post from "./Post";
import axios from "axios";
import { useState, useEffect } from "react";

function PostList() {
  const [allPosts, setAllPosts] = useState([]);
  async function fetchPosts() {
    const response = await axios.get(
      "https://6b127ddd346a7b14ea751c63.mockapi.io/api/v1/posts",
    );
    console.log(response.data);
    setAllPosts(response.data);
  }
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <section>
      <h2>Latest Posts</h2>
      {allPosts.map((post) => {
        return <Post key={post.id} title={post.title} content={post.text} />;
      })}
    </section>
  );
}
export default PostList;
