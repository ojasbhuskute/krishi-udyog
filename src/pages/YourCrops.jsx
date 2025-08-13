import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, query, where, onSnapshot, deleteDoc, doc, updateDoc } from "firebase/firestore";
import EditCropModal from "../components/EditCropModal";
import "./YourCrops.css";

const YourCrops = () => {
  const [crops, setCrops] = useState([]);
  const [editingCrop, setEditingCrop] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = () => {};

    if (auth.currentUser) {
      const q = query(collection(db, "crops"), where("farmerId", "==", auth.currentUser.uid));
      unsubscribe = onSnapshot(q, (snapshot) => {
        setCrops(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      });
    } else {
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this crop?")) {
      await deleteDoc(doc(db, "crops", id));
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    await updateDoc(doc(db, "crops", id), {
      status: currentStatus === "Available" ? "Sold" : "Available",
    });
  };

  if (loading) {
    return <p className="loading">Loading your crops...</p>;
  }

  if (!auth.currentUser) {
    return <p className="not-logged">Please login to view your crops.</p>;
  }

  return (
    <div className="your-crops-container">
      <h2 className="title">🌾 Your Crops</h2>
      <div className="crops-grid">
        {crops.length === 0 ? (
          <p className="no-crops">No crops listed yet.</p>
        ) : (
          crops.map((crop) => (
            <div key={crop.id} className="crop-card">
              <img src={crop.imageUrl} alt={crop.cropName} style={{ width: "100%", borderRadius: "8px" }} />
              <h3>{crop.cropName}</h3>
              <p>Qty: {crop.quantity} kg</p>
              <p>Price: ₹{crop.price}</p>
              <p>Status: <b>{crop.status || "Available"}</b></p>
              <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                <button onClick={() => setEditingCrop(crop)}>Edit</button>
                <button onClick={() => handleDelete(crop.id)}>Delete</button>
                <button onClick={() => handleStatusToggle(crop.id, crop.status || "Available")}>
                  Mark as {crop.status === "Sold" ? "Available" : "Sold"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {editingCrop && (
        <EditCropModal crop={editingCrop} onClose={() => setEditingCrop(null)} />
      )}
    </div>
  );
};

export default YourCrops;
