import { useForm } from "react-hook-form";
import { useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import styles from "../styles/PostForm.module.css";

function PostForm({ handleRefresh }) {
  const [successMessage, setSuccessMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onChange",
  });

  async function onSubmit(data) {
    setSuccessMessage("");
    setSubmitError("");

    try {
      await axios.post(
        "https://6b127ddd346a7b14ea751c63.mockapi.io/api/v1/posts",
        data,
      );
      setSuccessMessage("Post published successfully!");
      reset();
      handleRefresh();
    } catch (error) {
      console.error(error);
      setSubmitError("Failed to publish post");
    }
  }

  return (
    <section className={styles.card}>
      <div>
        <h2 className={styles.title}>Create New Post</h2>
        <p className={styles.description}>
          Share a short update with your readers.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="title">
            Post Title
          </label>
          <input
            id="title"
            type="text"
            className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
            placeholder="Enter post title"
            {...register("title", {
              required: "This field is required",
              minLength: {
                value: 5,
                message: "Minimum 5 characters",
              },
            })}
          />
          {errors.title && (
            <p className={styles.fieldError}>{errors.title.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="text">
            Post Content
          </label>
          <textarea
            id="text"
            className={`${styles.textarea} ${errors.text ? styles.textareaError : ""}`}
            placeholder="Write your post content"
            {...register("text", {
              required: "This field is required",
              minLength: {
                value: 5,
                message: "Minimum 5 characters",
              },
            })}
          />
          {errors.text && (
            <p className={styles.fieldError}>{errors.text.message}</p>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Publishing..." : "Publish Post"}
        </button>

        {successMessage && (
          <p className={styles.successMessage} role="status">
            {successMessage}
          </p>
        )}
        {submitError && (
          <p className={styles.errorMessage} role="alert">
            {submitError}
          </p>
        )}
      </form>
    </section>
  );
}

PostForm.propTypes = {
  handleRefresh: PropTypes.func.isRequired,
};

export default PostForm;
