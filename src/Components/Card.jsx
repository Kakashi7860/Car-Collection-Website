import "./Card.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Card({ title, description, image }) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/car/${title}`);
  };

  return (
    <div 
      className="luxury-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-img" />
        <div className={`card-overlay ${isHovered ? 'active' : ''}`}></div>
      </div>
      <div className="card-content">
        <h2 className="card-title">{title}</h2>
        <div className="title-underline"></div>
        <p className="card-desc">{description}</p>
        <button className="luxury-button">Explore</button>
      </div>
    </div>
  );
}

export default Card;