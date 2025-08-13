// // src/components/FarmersCropsList.jsx
// import React, { useEffect, useState } from 'react';
// import { collection, getDocs } from 'firebase/firestore';
// import { db } from '../firebase'; // adjust path to your Firebase config

// function FarmersCropsList() {
//   const [crops, setCrops] = useState([]);

//   useEffect(() => {
//     const fetchCrops = async () => {
//       const cropsSnapshot = await getDocs(collection(db, 'crops'));
//       const cropData = cropsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//       setCrops(cropData);
//     };
//     fetchCrops();
//   }, []);

//   return (
//     <div className="farmers-crops-list">
//       <h2>👨‍🌾 Farmers' Listed Crops</h2>
//       {crops.length === 0 ? (
//         <p>No crops listed yet.</p>
//       ) : (
//         <ul>
//           {crops.map((crop, index) => (
//             <li key={index} className="crop-item">
//               <strong>{crop.farmerName}</strong> listed <strong>{crop.cropName}</strong> -
//               {` ${crop.quantity}kg @ ₹${crop.price}`}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }
// export default FarmersCropsList;