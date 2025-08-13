import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { db } from '../firebase';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import './OrderPage.css';

const OrderPage = () => {
  const { cropId } = useParams();
  const [quantity, setQuantity] = useState('');
  const [dealerName, setDealerName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, 'orders'), {
      cropId,
      quantity,
      dealerName,
      status: 'pending',
      createdAt: Timestamp.now()
    });

    alert('Order placed successfully');
    setQuantity('');
    setDealerName('');
  };

  return (
    <div className="order-page">
      <h2>Place Order for Crop: {cropId}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Dealer Name"
          value={dealerName}
          onChange={(e) => setDealerName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default OrderPage;
