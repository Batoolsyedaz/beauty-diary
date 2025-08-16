import React from "react";
import { Link } from "react-router-dom"; // make sure react-router-dom is installed

const tutorials = [
  { 
    title: "Natural Everyday Makeup", 
    image: "https://i.ytimg.com/vi/NI7h5WOcixU/maxresdefault.jpg", 
    level: "Beginner",
    link: "https://www.youtube.com/watch?v=NI7h5WOcixU"
  },
  { 
    title: "Evening Glam Look", 
    image: "https://i.ytimg.com/vi/j6nX_q4t9ac/maxresdefault.jpg", 
    level: "Intermediate",
    link: "https://www.youtube.com/watch?v=j6nX_q4t9ac"
  },
  { 
    title: "Festive Party Makeup", 
    image: "https://i.ytimg.com/vi/nf8ySuesAPg/maxresdefault.jpg", 
    level: "Advanced",
    link: "https://www.youtube.com/watch?v=ga4F4RV57D4"
  },
];

const Tutorials = () => {
  return (
    <div>
      <h1>Makeup Tutorials</h1>
      <div className="product-grid">
        {tutorials.map((t, idx) => (
          <Link to={t.link} key={idx} className="card-link">
            <div className="card">
              <img src={t.image} alt={t.title} />
              <h3>{t.title}</h3>
              <p>Skill Level: {t.level}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Tutorials;
