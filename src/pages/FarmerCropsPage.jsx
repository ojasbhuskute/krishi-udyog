import CropForm from "./CropForm";
import MyCropsList from "./MyCropsList";
import "./FarmerCropsPage.css";
const FarmerCropsPage = () => {
  return (
    <div>
      <h1>Farmer Crops Page</h1>
      {
        <div className="farmer-page-container">
          <h2 className="section-heading">List a New Crop</h2>
          <CropForm />
          <h2 className="section-heading section-heading-margin">My Listed Crops</h2>
          <MyCropsList />
        </div>
      }
    </div>
  );
};

export default FarmerCropsPage;