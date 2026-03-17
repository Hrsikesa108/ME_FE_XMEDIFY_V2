function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <img src={blog.img} alt={blog.title} />

      <div className="blog-card__body">
        <div className="blog-card__meta">
          <span>{blog.category}</span>
          <span>{blog.date}</span>
        </div>

        <h3>{blog.title}</h3>

        <div className="blog-card__author">
          <img src={blog.authorImage} alt={blog.author} />
          <span>{blog.author}</span>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;
