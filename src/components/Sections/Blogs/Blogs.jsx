import BlogCard from "./BlogCard";
import blog from "../../../assets/blog.jpg";
import author1 from "../../../assets/ahmad-stevens.jpg";
import author2 from "../../../assets/heena.jpg";
import author3 from "../../../assets/lesley.jpg";

function Blogs() {
  const blogs = [
    {
      img: blog,
      category: "Medical",
      date: "March 18, 2026",
      title: "How to choose the right specialist for a same-day consult",
      author: "Dr Ahmad Stevens",
      authorImage: author1
    },
    {
      img: blog,
      category: "Wellness",
      date: "March 09, 2026",
      title: "Five signals that a virtual follow-up is enough",
      author: "Dr Heena",
      authorImage: author2
    },
    {
      img: blog,
      category: "Community",
      date: "February 26, 2026",
      title: "Building a calmer patient journey with better discovery",
      author: "Dr Lesley",
      authorImage: author3
    }
  ];

  return (
    <section className="home-section container">
      <div className="section-heading">
        <div>
          <p className="section-heading__eyebrow">BLOGS & RESOURCES</p>
          <h2 className="section-title">
            Helpful reading that feels part of the product, not bolted on.
          </h2>
        </div>
      </div>

      <div className="blog-grid">
        {blogs.map((item) => (
          <BlogCard key={item.title} blog={item} />
        ))}
      </div>
    </section>
  );
}

export default Blogs;
