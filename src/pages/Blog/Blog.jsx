import React from 'react';
import SectionHeader from '../../components/common/SectionHeader';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    title: 'Jewelry Styling Tips for Every Occasion',
    description: 'Learn how to layer necklaces and stack rings for a perfect everyday look. Whether you are heading to the office or a night out, we have the ultimate guide for you.',
    date: 'Oct 12, 2023',
    image: '/assets/blog1.jpg',
    featured: true
  },
  {
    id: 2,
    title: 'Mother\'s Day Special Collection',
    description: 'Find the perfect gift to show your appreciation with our curated collection.',
    date: 'May 05, 2023',
    image: '/assets/blog2.jpg',
    featured: false
  },
  {
    id: 3,
    title: 'The Ultimate Wedding Season Guide',
    description: 'A guide to choosing the right bridal jewelry that complements your beautiful dress.',
    date: 'Apr 20, 2023',
    image: '/assets/blog3.jpg',
    featured: false
  },
  {
    id: 4,
    title: 'Diwali Special Offers & New Arrivals',
    description: 'Celebrate the festival of lights with our new traditional gold collection.',
    date: 'Nov 01, 2023',
    image: '/assets/blog4.jpg',
    featured: false
  },
  {
    id: 5,
    title: 'Understanding Diamond Clarity',
    description: 'Before making your big purchase, understand what diamond clarity really means.',
    date: 'Jan 15, 2024',
    image: '/assets/blog5.jpg',
    featured: false
  },
  {
    id: 6,
    title: 'Caring for your Antique Jewelry',
    description: 'Simple tips and tricks to keep your vintage pieces sparkling like new.',
    date: 'Feb 28, 2024',
    image: '/assets/blog6.jpg',
    featured: false
  }
];

const Blog = () => {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="blog-page section-padding bg-light">
      <div className="container">
        <SectionHeader title="Our Journal" subtitle="News, Tips, and Trends" className="text-center" />
        
        {/* Featured Post */}
        {featuredPost && (
          <div className="featured-post">
            <div className="featured-image">
              <img src={featuredPost.image} alt={featuredPost.title} onError={(e) => {e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<div class="blog-placeholder"></div>'}} />
            </div>
            <div className="featured-content">
              <span className="blog-date">{featuredPost.date}</span>
              <h2>{featuredPost.title}</h2>
              <p>{featuredPost.description}</p>
              <button className="read-more-btn">Read Article</button>
            </div>
          </div>
        )}

        <div className="blog-page-grid">
          {regularPosts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-image-container">
                <img src={post.image} alt={post.title} onError={(e) => {e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<div class="blog-placeholder"></div>'}} />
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
        
        <div className="text-center" style={{marginTop: '4rem'}}>
          <button className="read-more-btn">Load More Articles</button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
