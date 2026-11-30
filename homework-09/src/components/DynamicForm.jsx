import { useForm } from "react-hook-form";
import styles from "./DynamicForm.module.css";

function DynamicForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  function onSubmit(data) {
    console.log(data);
  }

  const firstValue = watch("firstField", "");
  const showSecondField = firstValue.length >= 5;

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="firstField">
          First Field
        </label>

        <input
          className={`${styles.input} ${
            errors.firstField ? styles.inputError : ""
          }`}
          id="firstField"
          type="text"
          placeholder="Enter at least 5 characters"
          {...register("firstField", {
            required: "Поле обязательно для заполнения",
            minLength: {
              value: 5,
              message: "Минимум 5 символов",
            },
          })}
        />

        {errors.firstField && (
          <p className={styles.error}>{errors.firstField.message}</p>
        )}
      </div>

      {showSecondField && (
        <div className={`${styles.field} ${styles.dynamicField}`}>
          <label className={styles.label} htmlFor="secondField">
            Second Field
          </label>

          <input
            className={styles.input}
            id="secondField"
            type="text"
            placeholder="Enter your text"
            {...register("secondField")}
          />
        </div>
      )}

      <button className={styles.button} type="submit">
        Send
      </button>
    </form>
  );
}

export default DynamicForm;
