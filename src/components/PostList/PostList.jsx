import styles from "./PostList.module.css";

export const PostList = ({ posts, onDelete }) => {
  if (!posts.length) {
    return <p className={styles.empty}>Постов пока нет</p>;
  }

  return (
    <div className={styles.grid}>
      {posts.map((post) => (
        <article key={post.id} className={styles.card}>
          <h2 className={styles.title}>{post.title}</h2>
          <p className={styles.body}>{post.body}</p>
          <button
            type="button"
            className={styles.delete}
            onClick={() => onDelete(post.id)}
          >
            Удалить
          </button>
        </article>
      ))}
    </div>
  );
};
