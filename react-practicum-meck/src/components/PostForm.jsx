import { useForm } from "react-hook-form";
import { useState } from "react";

import axios from "axios";
const [isSubmit, setIsSubmit] = useState("");

function PostForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onChange",
  });

  async function onSubmit(data) {
    const response = await axios.post(
      "https://6b127ddd346a7b14ea751c63.mockapi.io/api/v1/posts",
      data,
    );
    console.log(response.data);
    reset();
  }

  function showInfo() {}

  return (
    <section>
      <div>
        <h3>Create New Post</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            id="title"
            type="text"
            placeholder="Название Поста"
            {...register("title", {
              required: "Поле обязательно для заполнения",
              minLength: {
                value: 5,
                message: "Минимум 5 символов",
              },
            })}
          />
          {errors.title && <p>{errors.title.message}</p>}
          <textarea
            id="text"
            placeholder="Контент Поста"
            {...register("text", {
              required: "Поле обязательно для заполнения",
              minLength: {
                value: 5,
                message: "Минимум 5 символов",
              },
            })}
          ></textarea>
          {errors.text && <p>{errors.text.message}</p>}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Публикация..." : "Опубликовать пост"}
          </button>
        </form>
      </div>
    </section>
  );
}
export default PostForm;
