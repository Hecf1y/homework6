// import classes from "./NativeForm.module.css";

// export const NativeForm = () => {
//   return (
//     <form>
//       <input type="text" />
//       <input type="password" />
//       <button>Войти</button>
//     </form>
//   );
// };


import classes from './NativeForm.module.css';

export const NativeForm = () => {
  return (
    <form className={classes.form}>
      <h2 className={classes.title}>Вход</h2>

      <div className={classes.field}>
        <label htmlFor="login" className={classes.label}>
          Логин
        </label>
        <input
          id="login"
          name="login"
          type="text"
          placeholder="Введите логин"
          autoComplete="username"
          className={classes.input}
        />
      </div>

      <div className={classes.field}>
        <label htmlFor="password" className={classes.label}>
          Пароль
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Введите пароль"
          autoComplete="current-password"
          className={classes.input}
        />
      </div>

      <button type="submit" className={classes.submit}>
        Войти
      </button>
    </form>
  );
};