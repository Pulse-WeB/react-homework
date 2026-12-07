import { useState } from "react";
import Header from "./components/Header";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <PostList />
      <PostForm />
    </>
  );
}

export default App;
