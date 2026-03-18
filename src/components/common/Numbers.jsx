import React from 'react'
import { FaUsers } from "react-icons/fa6";
import { FaCar, FaClock } from "react-icons/fa";
import { BiRupee } from "react-icons/bi";
import { FaCarSide } from "react-icons/fa";
import { FaAward } from "react-icons/fa";



const Numbers = () => {
    const data = [
        {
            id: 0,
            icon: <FaCar size={25} className='text-pink-600' />,
            number: "100+",
            title: "Cabs Available"
        },
        {
            id: 1,
            icon: <FaUsers size={25} className='text-pink-600' />,
            number: "10,000+",
            title: "Happy Travelers"
        },
        {
            id: 2,
            icon: <FaClock size={22} className='text-pink-600' />,
            number: "24/7",
            title: "Service Available"
        },
        {
            id: 3,
            icon: <FaAward size={23} className='text-pink-600' />,
            number: "12+",
            title: "Years Of Expertise"
        }
    ]
    return (
        // <section className="container px-6 py-4 mx-auto">
        //     <div className="grid grid-cols-1 gap-6 my-10 px-8 lg:grid-cols-4">
        //         {data.map((item, index) => (
        //             <div
        //                 key={index}
        //                 className="flex items-center p-4 bg-white border-2 border-gray-200 rounded-lg shadow-sm  hover:border-2 hover:border-pink-500 transition-shadow duration-300"
        //             >
        //                 <div className="p-3 mr-4 bg-pink-200 text-white rounded-full">
        //                     {item.icon}
        //                 </div>
        //                 <div className="px-6">
        //                     <p className="mb-2 text-4xl font-bold text-gray-900">
        //                         {item.number}
        //                     </p>
        //                     <p className="text-sm font-normal text-gray-500">{item.title}</p>
        //                 </div>
        //             </div>
        //         ))}
        //     </div>
        // </section>
        <section className="container px-6 py-8 mx-auto">
            <div className="grid grid-cols-1 gap-6 my-10 px-8 lg:grid-cols-4">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center p-6 bg-white border-2 border-gray-200 rounded-xl shadow-md hover:shadow-lg hover:border-pink-500 transition-all duration-300 transform hover:scale-105"
                    >
                        <div className="p-4 mr-4 bg-pink-300 text-white shadow-md rounded-full">
                            {item.icon}
                        </div>
                        <div className="px-4">
                            <p className="mb-1 text-4xl font-bold text-gray-900">{item.number}</p>
                            <p className="text-sm font-medium text-gray-600">{item.title}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>

    )
}

export default Numbers