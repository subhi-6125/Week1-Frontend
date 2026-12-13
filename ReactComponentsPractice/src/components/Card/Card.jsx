
import "./Card.css";

function Card({ name, price, category }) {
  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p>Category: {category}</p>
      <p>Price: ₹{price}</p>
    </div>
  );
}

export default Card;
