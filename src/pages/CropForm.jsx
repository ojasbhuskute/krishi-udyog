import { useState } from "react";
import { db, storage, auth } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "./CropForm.css";

const CropForm = () => {
  const [form, setForm] = useState({
    cropName: "",
    quantity: "",
    price: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if user is logged in
    if (!auth.currentUser) {
      alert("You must be logged in to add crops.");
      return;
    }

    // Validate fields
    const { cropName, quantity, price, description, image } = form;
    if (!cropName || !quantity || !price || !description || !image) {
      alert("Please fill in all fields and upload an image.");
      return;
    }

    // Upload image to Firebase Storage
    let imageUrl = "";
    try {
      const imageRef = ref(storage, `crops/${Date.now()}_${image.name}`);
      await uploadBytes(imageRef, image);
      imageUrl = await getDownloadURL(imageRef);
    } catch (error) {
      console.error("Image upload failed:", error);
      alert("Image upload failed.");
      return;
    }

    // Add crop data to Firestore
    try {
      await addDoc(collection(db, "crops"), {
        cropName,
        quantity: Number(quantity),
        price: Number(price),
        description,
        imageUrl,
        farmerId: auth.currentUser.uid,
        timestamp: serverTimestamp(),
      });

      alert("✅ Crop listed successfully!");

      // Reset form
      setForm({
        cropName: "",
        quantity: "",
        price: "",
        description: "",
        image: null,
      });

      // Optional: reset file input
      document.getElementById("image").value = null;

    } catch (error) {
      console.error("Error adding crop:", error);
      alert("Failed to add crop.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="crop-form">
      <h3 className="crop-form-title">🌱 List a New Crop</h3>

      <div className="crop-form-group">
        <label htmlFor="cropName">Crop Name</label>
        <input
          id="cropName"
          name="cropName"
          placeholder="e.g. Wheat"
          value={form.cropName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="crop-form-group">
        <label htmlFor="quantity">Quantity (kg)</label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          placeholder="e.g. 100"
          value={form.quantity}
          onChange={handleChange}
          required
        />
      </div>

      <div className="crop-form-group">
        <label htmlFor="price">Price (₹)</label>
        <input
          id="price"
          name="price"
          type="number"
          placeholder="e.g. 500"
          value={form.price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="crop-form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Describe your crop..."
          value={form.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="crop-form-group">
        <label htmlFor="image">Image</label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/*"
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="crop-form-btn">
        Add Crop
      </button>
    </form>
  );
};

export default CropForm;
