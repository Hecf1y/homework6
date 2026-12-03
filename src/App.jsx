import { useState, useEffect } from "react";
import axios from "axios";
import { Header, PostForm, PostList, Loader, NativeForm } from "./components";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get("https://dummyjson.com/posts");
        setPosts(data.posts);
      } catch (err) {
        console.error("Ошибка загрузки постов:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleAddPost = async (formData) => {
    const { data } = await axios.post("https://dummyjson.com/posts/add", {
      title: formData.title,
      body: formData.body,
      userId: 1,
    });

    const newPost = { ...data, id: Date.now() };
    setPosts((prev) => [newPost, ...prev]);
    alert("Пост успешно добавлен!");
  };

  const handleDeletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  return (
    
    <div className="app">

      <NativeForm />

      <Header showForm={showForm} onToggleForm={() => setShowForm((v) => !v)} />

      <main className="container">
        {showForm && <PostForm onSubmit={handleAddPost} />}

        {loading ? (
          <Loader />
        ) : (
          <PostList posts={posts} onDelete={handleDeletePost} />
        )}
      </main>
    </div>
  );
}

export default App;
