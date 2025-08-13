import React, { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import "./AddCrop.css";

const AddCrop = () => {
  const [form, setForm] = useState({
    cropName: "",
    quantity: "",
    price: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!auth.currentUser) {
      setError("You must be logged in to add crops.");
      return;
    }

    const { cropName, quantity, price, description } = form;
    if (!cropName || !quantity || !price || !description) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "crops"), {
        cropName,
        quantity: Number(quantity),
        price: Number(price),
        description,
        farmerId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      });

      setSuccess("Crop added successfully!");
      setForm({
        cropName: "",
        quantity: "",
        price: "",
        description: "",
      });
    } catch (err) {
      setError("Failed to add crop. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="add-crop-container">
      <h2>Add a New Crop</h2>
      <form className="add-crop-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="cropName"
          placeholder="Crop Name"
          value={form.cropName}
          onChange={handleChange}
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity (kg)"
          value={form.quantity}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={form.price}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Crop"}
        </button>
        {success && <p className="success-msg">{success}</p>}
        {error && <p className="error-msg">{error}</p>}
      </form>
    </div>
  );
};

export default AddCrop;
