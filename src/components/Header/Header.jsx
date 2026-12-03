import styles from "./Header.module.css";

export const Header = ({ showForm, onToggleForm }) => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.logo}>Posts</h1>
        <button
          type="button"
          className={styles.addButton}
          onClick={onToggleForm}
        >
          {showForm ? "Закрыть" : "Добавить пост"}
        </button>
      </div>
    </header>
  );
};
