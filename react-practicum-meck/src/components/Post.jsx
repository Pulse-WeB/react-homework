function Post({ title, content }) {
  return (
    <article>
      <h4>{title}</h4>
      <p>{content}</p>
      <button>Удалить Пост</button>
    </article>
  );
}
export default Post;
