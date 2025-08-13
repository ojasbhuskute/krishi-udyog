import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { doc, updateDoc, collection, query, where, onSnapshot } from "firebase/firestore";

const EditCropModal = ({ crop, onClose }) => {
  const [form, setForm] = useState({
    cropName: crop.cropName,
    quantity: crop.quantity,
    price: crop.price,
    description: crop.description,
  });
  const [loading, setLoading] = useState(false);
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    let unsubscribe;
    if (auth.currentUser) {
      const q = query(collection(db, "crops"), where("farmerId", "==", auth.currentUser.uid));
      unsubscribe = onSnapshot(q, (snapshot) => {
        setCrops(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      });
    }
    return () => unsubscribe && unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await updateDoc(doc(db, "crops", crop.id), {
      ...form,
    });
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Edit Crop</h3>
        <form onSubmit={handleSubmit}>
          <input name="cropName" value={form.cropName} onChange={handleChange} />
          <input name="quantity" value={form.quantity} onChange={handleChange} />
          <input name="price" value={form.price} onChange={handleChange} />
          <textarea name="description" value={form.description} onChange={handleChange} />
          <button type="submit" disabled={loading}>{loading ? "Saving..." : "Save"}</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default EditCropModal;