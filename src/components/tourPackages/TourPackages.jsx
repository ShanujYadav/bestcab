import React, { useEffect } from "react";
import TourPackageData from "./TourPackageData.js";
import TravelCard from "./TravelCard";
import { useLocation } from 'react-router-dom';

const TourPackages = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6 p-6 mt-20 ">
      {TourPackageData.map((destination, index) => (
        <TravelCard
          key={destination.id}
          index={index}
          title={destination.title}
          description={destination.desc}
          image={destination.image}
          include={destination.include}
        />
      ))}
    </div>
  );
};

export default TourPackages;