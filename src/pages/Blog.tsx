import React from 'react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const blogs = [
    { id: 1, title: 'The Fashion Trends of 2026', image: '/assets/img/post1.jpg', date: 'May 15, 2026' },
    { id: 2, title: 'How to Choose the Perfect Jewelry', image: '/assets/img/post2.jpg', date: 'May 10, 2026' },
    { id: 3, title: 'Sustainable Fashion: Why it Matters', image: '/assets/img/post3.jpg', date: 'May 05, 2026' },
  ];

  return (
    <div>
      <section className="cs_page_heading text-center position-relative cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/shop_bg.jpg)', padding: '60px 0' }}>
        <div className="cs_hero_overlay position-absolute" style={{ backgroundColor: 'rgba(0,0,0,0.5)', top: 0, left: 0, right: 0, bottom: 0 }} />
        <div className="container position-relative">
          <h2 className="cs_fs_50 cs_bold cs_white_color mb-0">Our Blog</h2>
        </div>
      </section>

      <section className="container py-5 mt-5">
        <div className="row">
          {blogs.map(blog => (
            <div key={blog.id} className="col-lg-4 col-md-6 mb-4">
              <div className="cs_post cs_style_1 border rounded overflow-hidden">
                <Link to="/blog" className="cs_post_thumb">
                  <img src={blog.image} alt={blog.title} className="w-100" />
                </Link>
                <div className="cs_post_info p-4">
                  <div className="cs_post_meta mb-2 text-muted">{blog.date}</div>
                  <h3 className="cs_post_title cs_fs_21 cs_semibold mb-3">
                    <Link to="/blog">{blog.title}</Link>
                  </h3>
                  <Link to="/blog" className="cs_post_btn cs_medium text-accent">Read More</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="cs_height_140 cs_height_lg_80" />
    </div>
  );
};

export default Blog;
