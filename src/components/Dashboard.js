import React from "react";
import { FaClipboardList, FaShoppingBag, FaBookOpen, FaUsers, FaSearch } from "react-icons/fa";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

const Dashboard = ({ setActivePage }) => {
  const quickActions = [
    { title: "Daily Routine", icon: <FaClipboardList />, description: "Log your daily skincare & makeup routine.", page: "routine" },
    { title: "Latest Products", icon: <FaShoppingBag />, description: "Discover trending beauty products.", page: "products" },
    { title: "Tutorials", icon: <FaBookOpen />, description: "Learn tips & tricks from professionals.", page: "tutorials" },
    { title: "Forum", icon: <FaUsers />, description: "Connect with a beauty-loving community.", page: "forum" },
  ];

  const featuredItems = [
    { title: "Glowing Skin Tutorial", image: "https://cdn.prod.website-files.com/628ba7e416903d0c51e6fdc4/6577e6eedbbf37c3e0f87568_20231212T0451-95bd0b77-1ff8-4f59-b272-de99fd89fc39.jpeg", page: "tutorials" },
    { title: "Top Lipsticks", image: "https://media.istockphoto.com/id/973922594/photo/set-or-collage-female-lips-with-different-color-of-lipsticks-on-the-female-lips.jpg?s=612x612&w=0&k=20&c=xJ4i3fB-qSJzM4LGbjDX1EfYRYo-mwE0Zl_0BL2Fnj4=", external: "https://www.byrdie.com/best-long-lasting-lipsticks-4585022" },
    { title: "Evening Makeup Routine", image: "https://viseartofficial.in/cdn/shop/articles/10-Steps-to-Create-Simple-Evening-Makeup-Look_1024x1024.jpg?v=1709640435", page: "tutorials" },
  ];

  return (
    <div className="dashboard-container">

      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="logo">Beauty<span className="logo-highlight">Diary</span></h1>
        </div>

        <div className="header-center">
          <input type="text" placeholder="Search..." className="search-bar" />
          <button className="search-button"><FaSearch /></button>
        </div>

        <nav className="header-right">
          <a href="#about">About</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </header>

      {/* Welcome Section */}
      <div className="welcome-section">
        <h2 className="glow-heading">Welcome to Beauty Diary</h2>
        <p className="glow-paragraph">
          Step into a world where beauty meets creativity! Track your skincare and makeup journey,
          explore stunning tutorials, discover trending products, and connect with a community of beauty lovers.
        </p>
      </div>

      {/* Quick Action Cards */}
      <div className="quick-actions">
        {quickActions.map((item, idx) => (
          <div
            key={idx}
            className="action-card"
            onClick={() => setActivePage(item.page)}
            style={{ cursor: "pointer" }}
          >
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      {/* Featured Carousel */}
      <div className="featured-carousel">
        {featuredItems.map((item, idx) => (
          item.external ? (
            <a
              href={item.external}
              target="_blank"
              rel="noopener noreferrer"
              className="carousel-card"
              key={idx}
            >
              <img src={item.image} alt={item.title} />
              <h4>{item.title}</h4>
            </a>
          ) : (
            <div
              key={idx}
              className="carousel-card"
              onClick={() => setActivePage(item.page)}
              style={{ cursor: "pointer" }}
            >
              <img src={item.image} alt={item.title} />
              <h4>{item.title}</h4>
            </div>
          )
        ))}
      </div>

      {/* About Section */}
      <section id="about" className="about-section">
        <h2>About Beauty Diary</h2>
        <p className="beauty-paragraph">
          💄 Beauty Diary is a vibrant platform for beauty enthusiasts to track routines, discover products, 
          learn from tutorials, and connect with like-minded people. 🌟  
          We aim to inspire creativity, boost confidence, and support your beauty journey every day. 💅✨
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <h2>Contact Us</h2>
        <p>Have questions or suggestions? Reach out to us:</p>
        <ul>
          <li>Email: support@beautydiary.com</li>
          <li>Phone: +1 234 567 890</li>
          <li>Address: 123 Beauty Lane, Skincare City</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="social-icons">
          <span className="icon"><FaInstagram /></span>
          <span className="icon"><FaFacebook /></span>
          <span className="icon"><FaTwitter /></span>
        </div>
        <p>© 2025 Beauty Diary. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default Dashboard;
