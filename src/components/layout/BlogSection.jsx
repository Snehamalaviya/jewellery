import React from 'react';
import './BlogSection.css';
import SectionHeader from '../common/SectionHeader';

const blogPosts = [
  {
    id: 1,
    title: 'Jewelry Styling Tips',
    description: 'Learn how to layer necklaces and stack rings for a perfect everyday look.',
    date: 'Oct 12, 2023',
    image: '/assets/blog1.jpg'
  },
  {
    id: 2,
    title: 'Mother\'s Day Special',
    description: 'Find the perfect gift to show your appreciation with our curated collection.',
    date: 'May 05, 2023',
    image: '/assets/blog2.jpg'
  },
  {
    id: 3,
    title: 'Wedding Season',
    description: 'A guide to choosing the right bridal jewelry that complements your dress.',
    date: 'Apr 20, 2023',
    image: '/assets/blog3.jpg'
  },
  {
    id: 4,
    title: 'Diwali Special',
    description: 'Celebrate the festival of lights with our new traditional gold collection.',
    date: 'Nov 01, 2023',
    image: '/assets/blog4.jpg'
  }
];

const BlogSection = () => {
  return (
    <section className="blog-section section-padding bg-light">
      <div className="container">
        <SectionHeader title="From our blog" className="text-center" />
        
        <div className="blog-grid">
          {blogPosts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-image-container">
                {post.image ? (
                  <img src={post.image} alt={post.title} />
                ) : (
                  <div className="blog-placeholder"></div>
                )}
              </div>
              <div className="blog-content">
                <span className="blog-date">{post.date}</span>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-description">{post.description}</p>
                <a href={`#blog-${post.id}`} className="blog-link">
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
