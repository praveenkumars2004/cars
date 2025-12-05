import React from 'react';
import './testblog.css';
import m9 from './assets/m9.jpg';
import m10 from './assets/m10.jpg';
import m11 from './assets/m11.jpg';

function TestBlog() {
  const blogs = [
    {
      img: m9,
      alt: "Future Cars",
      title: " Future of Toy Cars",
      description: "AI-powered toy vehicles with enhanced speed, control, and style. Dive into the next-gen toy revolution!"
    },
    {
      img: m10,
      alt: "Exclusive Products",
      title: " Exclusive Product Launch",
      description: "Unveiling our premium collection with voice commands, turbo mode, and authentic car sounds. Limited edition!"
    },
    {
      img: m11,
      alt: "Top Gifts",
      title: " Best Picks for Gifting",
      description: "Make every celebration special with our curated gift ideas. Toy cars kids will never forget!"
    }
  ];

  return (
    <div className="blog-container">
     
        <h2
  className="text-center mb-5"
  style={{
    
    fontWeight: '1000',
    fontSize: '3rem',
    background: 'linear-gradient(90deg, #ff6f00, #ff3d00)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    letterSpacing: '1.5px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s',
  }}
  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
>
  Latest Blogs & Toy News
</h2>
      <div className="blog-cards">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>
            <img src={blog.img} alt={blog.alt} className="blog-image" />
            <h3>{blog.title}</h3>
            <p>{blog.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TestBlog;
