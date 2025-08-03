// src/components/Blog/Blog.jsx
import React from 'react';
import './Blog.css';

const blogData = [
  {
    id: 1,
    title: 'How Hominest Uses AI to Build Homes',
    date: 'July 15, 2025',
    author: 'Aaduuu',
    image: 'https://source.unsplash.com/400x250/?ai,architecture',
    description: 'Discover how Hominest leverages AI technology to generate beautiful, efficient home layouts instantly for anyone across India.'
  },
  {
    id: 2,
    title: 'Revolutionizing Rural Housing with ChatGPT',
    date: 'July 18, 2025',
    author: 'Hominest Team',
    image: 'https://source.unsplash.com/400x250/?rural,home',
    description: 'Hominest is breaking barriers by making tech-driven design accessible to rural communities. Here’s how we do it.'
  },
  {
    id: 3,
    title: 'Meet the Minds Behind Hominest',
    date: 'July 20, 2025',
    author: 'Team Hominest',
    image: 'https://source.unsplash.com/400x250/?team,startup',
    description: 'Get to know the passionate team, our mission, and our journey to democratize housing through technology.'
  },
  {
    id: 4,
    title: 'How to Generate Your First Layout',
    date: 'July 25, 2025',
    author: 'Aaduuu',
    image: 'https://source.unsplash.com/400x250/?blueprint,house',
    description: 'A quick guide on how users can generate their first home layout with ease using our AI-powered generator.'
  },
  {
    id: 5,
    title: 'Why WhatsApp Integration Matters',
    date: 'July 28, 2025',
    author: 'Hominest Tech Team',
    image: 'https://source.unsplash.com/400x250/?whatsapp,chatbot',
    description: 'Explore how our WhatsApp bot makes it easier for anyone — even those without internet — to access home designs.'
  },
  {
    id: 6,
    title: 'What Makes Hominest a Unicorn-in-the-Making?',
    date: 'July 30, 2025',
    author: 'Aaduuu',
    image: 'https://source.unsplash.com/400x250/?startup,success',
    description: 'From vision to execution, learn why industry experts are calling Hominest the next big thing in tech + housing.'
  },
  {
    id: 7,
    title: 'Behind the Code: Frontend Magic of Hominest',
    date: 'August 1, 2025',
    author: 'Bhavani Singh Thakur',
    image: 'https://source.unsplash.com/400x250/?frontend,react',
    description: 'Take a deep dive into the UI/UX design, components, and frontend architecture that powers the Hominest experience.'
  },
  {
    id: 8,
    title: 'Security & Scalability in Hominest Backend',
    date: 'August 2, 2025',
    author: 'Jitendra Verma',
    image: 'https://source.unsplash.com/400x250/?backend,security',
    description: 'Learn how the Hominest backend ensures secure, scalable, and fast data handling with Django and cloud technologies.'
  }
];

const Blog = () => {
  return (
    <div className="blog-section">
      <h2 className="blog-heading">Latest Blog Posts & Updates</h2>
      <div className="blog-container">
        {blogData.map((blog) => (
          <div className="blog-card" key={blog.id}>
            {/* <img src={blog.image} alt={blog.title} className="blog-image" /> */}
            <div className="blog-content">
              <h3>{blog.title}</h3>
              <p className="blog-meta">{blog.date} • {blog.author}</p>
              <p>{blog.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
