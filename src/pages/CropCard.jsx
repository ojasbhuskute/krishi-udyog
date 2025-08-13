// CropCard.js
import "./CropCard.css";
import { Link } from 'react-router-dom';
export default function CropCard({ crop, onDelete }) {
  return (
    <div className="crop-card">
      <img src={crop.imageUrl} alt={crop.cropName} className="crop-image" />
      <div className="crop-info">
        <h3>{crop.cropName}</h3>
        <p><strong>Quantity:</strong> {crop.quantity} kg</p>
        <p><strong>Price:</strong> ₹{crop.price}</p>
        <p className="crop-description">{crop.description}</p>
        <button className="delete-button" onClick={onDelete}>Delete</button>
      </div>
      <Link to={`/order/${crop.id}`}>
       <button>Buy</button>
      </Link>
    </div>
  );
}
