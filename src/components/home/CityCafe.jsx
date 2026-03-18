import React from "react";

export const CityCafe = () => {
  const highlights = [
    { title: "Jodhpur" },
    { title: "Udaipur"},
    { title: "Jaisalmer" },
    { title: "Bikaner "},
    { title: "Bhilwara"  },
    { title: "Ajmer" },
    { title: "Agra " },
    { title: "Delhi" },
    { title: "Pushkar"  },
    { title: "Indore"},
  ];

  return (
    <section className="py-20"> {/* min-h-screen hataya aur py-20 add kiya */}
  <div className="container mx-auto flex flex-col items-center justify-center px-4 sm:px-6 md:px-8"> 
    <h2 className="text-3xl font-semibold mb-5 text-center text-gray-800 py-2 px-6">
      Top Cities We Serve!
    </h2>
    <p>From Pink City to Metro Streets – We Drive You Everywhere!</p>

    <div className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 p-4">
      {highlights.map((skill, index) => (
        <div
          key={index}
          className="flex flex-col items-center justify-center bg-gray-100 rounded-lg shadow-md hover:shadow-lg hover:bg-pink-200 hover:border hover:border-pink-500 transition-shadow duration-300
          w-32 h-20 sm:w-20 sm:h-20 md:w-20 md:h-20 lg:w-44 lg:h-20"
        >
          <p className="text-sm sm:text-base md:text-xl font-semibold text-center">{skill.title}</p>
        </div>
      ))}
    </div>
  </div>
</section>

  );
};
