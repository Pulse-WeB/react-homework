import { useState } from "react";
import Header from "./components/Header";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import styles from "./styles/App.module.css";

function App() {
  const [refreshPosts, setRefreshPosts] = useState(false);

  function handleRefresh() {
    setRefreshPosts((prev) => !prev);
  }

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.layout}>
          <div className={styles.postsColumn}>
            <PostList refreshPosts={refreshPosts} />
          </div>
          <div className={styles.formColumn}>
            <PostForm handleRefresh={handleRefresh} />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
