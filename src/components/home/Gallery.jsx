import React from "react";

import img1 from "../../assets/gallery/1.webp";
import img2 from "../../assets/gallery/2.webp";
import img3 from "../../assets/gallery/3.webp";
import img4 from "../../assets/gallery/4.webp";
import img5 from "../../assets/gallery/5.webp";
import img6 from "../../assets/gallery/6.webp";

const images = [img1, img2, img3, img4, img5, img6];

function Gallery() {
  return (
    <section className="py-16 px-12 bg-white">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-semibold text-gray-800">
          Captured Journeys - From Destinations to Memories
        </h2>
        <p className="text-gray-600 mt-3">
          Enjoy your vacation with family, friends & Loved Ones!
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 justify-center items-center">
        {images.map((img, index) => (
          <div key={index} className="overflow-hidden shadow-lg">
            <img
              src={img}
              alt={`Tour Spot ${index + 1}`}
              loading="lazy"
              decoding="async"
              width="400"
              height="250"
              className="w-full h-[250px] object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>

    </section>
  );
}

export default Gallery;
