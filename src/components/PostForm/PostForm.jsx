import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import styles from "./PostForm.module.css";

const schema = yup
  .object({
    title: yup
      .string()
      .trim()
      .required("Заголовок обязателен")
      .min(3, "Минимум 3 символа"),
    body: yup
      .string()
      .trim()
      .required("Текст поста обязателен")
      .min(5, "Минимум 5 символов"),
  })
  .required();

export const PostForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { title: "", body: "" },
  });

  const submit = async (data) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(submit)} noValidate>
      <div className={styles.field}>
        <label htmlFor="title">Заголовок</label>
        <input
          id="title"
          type="text"
          placeholder="Введите заголовок"
          {...register("title")}
        />
        {errors.title && (
          <span className={styles.error}>{errors.title.message}</span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="body">Текст поста</label>
        <textarea
          id="body"
          rows={4}
          placeholder="Введите текст поста"
          {...register("body")}
        />
        {errors.body && (
          <span className={styles.error}>{errors.body.message}</span>
        )}
      </div>

      <button type="submit" className={styles.submit} disabled={isSubmitting}>
        {isSubmitting ? "Отправка..." : "Отправить"}
      </button>
    </form>
  );
};
