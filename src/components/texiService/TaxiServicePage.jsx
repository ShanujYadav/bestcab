import React, { Suspense, lazy } from "react";
import {Link, useParams } from "react-router-dom";
import heroImg from '../../assets/Banner.webp';
import { ConnectForm } from "../common/ConnectForm";
import { cities } from "./cityData";

const Resale = lazy(() => import("../home/Resale").then((module) => ({ default: module.Resale })));
const Tycoons = lazy(() => import("../home/Tycoons").then((module) => ({ default: module.Tycoons })));
const Testimonials = lazy(() => import("../common/Testimonials"));

export function TaxiServiceCards() {
    return (
        <>
            <div className="px-8 py-12">
                <section className="relative h-[60vh] w-full">
                    <img
                        src={heroImg}
                        alt="About Hero"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover "
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600/80 to-pink-500/80"></div>
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4 sm:px-10 md:px-20 text-center">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif">Taxi Services</h1>
                        <p className="text-lg sm:text-xl md:text-2xl mt-4 max-w-3xl">
                            Explore India with custom tour packages for Rajasthan, Jaipur, and beyond          </p>
                    </div>
                </section>
                <h2 className="text-3xl font-semibold text-center my-12">
                    One Way & Round Trip Taxi Service Across India
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {cities.map((city) => (
                        <Link
                            to={`/taxi-service/${city.key}`}
                            key={city.key}
                            className="rounded-xl overflow-hidden border shadow hover:bg-pink-100 transition duration-300 cursor-pointer block"
                        >
                            <img
                                src={city.img}
                                alt={city.name}
                                loading="lazy"
                                decoding="async"
                                className="h-40 w-full object-cover"
                            />
                            <div className="p-4 text-center">
                                <h3 className="text-lg font-medium">{city.name}</h3>
                                <p className="text-gray-600 text-sm">Taxi Service</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <Suspense fallback={null}>
                <Resale />
            </Suspense>
        </>
    );
}








// Dynamic City Page Component
export function TaxiServicePage() {
    const { city } = useParams();
  
  const cityInfo = cities.find(c => c.key === city?.toLowerCase());

  if (!cityInfo) {
    return <div className="p-8 text-center text-xl">City not found</div>;
  }
    return (<>
        <div className="px-6 sm:px-12 lg:px-20">
            <img
                src={cityInfo.img}
                alt={cityInfo.name}
                loading="eager"
                decoding="async"
                className="rounded-xl shadow mb-6 w-full h-96 object-cover object-center mt-20 mx-auto block"
            />

            <div className="py-12 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-x-12 gap-y-8">
                {/* Left Side - City Info + Popular Routes */}
                <div className="lg:col-span-2 space-y-10">
                    {/* City Info */}
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Taxi Service in {cityInfo.name}</h1>
                        <p className="flex items-center gap-2 text-yellow-500 mb-4">
                            ⭐ {cityInfo.rating}
                        </p>
                        <p className="text-gray-700 mb-8 leading-relaxed">{cityInfo.description}</p>

                        {/* Why Choose Us */}
                        <div className="bg-blue-50 p-6 rounded-xl mb-8">
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                🚖 Why Choose Our Service
                            </h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-pink-600">
                                <li>✔ 24/7 Availability</li>
                                <li>✔ Competitive Pricing</li>
                                <li>✔ Professional Drivers</li>
                                <li>✔ Clean & Comfortable Vehicles</li>
                            </ul>
                        </div>
                    </div>

                    {/* Popular Routes */}
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Popular Routes from {cityInfo.name}</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {cityInfo.routes.slice(0, 6).map((route, i) => (
                                <div
                                    key={i}
                                    className="bg-gray-100 px-4 py-3 rounded-lg flex items-center gap-2"
                                >
                                    <span className="text-pink-600">📍</span> {route}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900 bg-opacity-80 backdrop-blur-md border border-gray-700 p-6 rounded-xl shadow-lg h-fit sticky top-8 text-white">
                    <ConnectForm />
                </div>
            </div>
        </div>
        <Suspense fallback={null}>
            <Tycoons />
            <Testimonials />
        </Suspense>
    </>
    );
}
