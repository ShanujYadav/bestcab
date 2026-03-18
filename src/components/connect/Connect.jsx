import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaTaxi, FaHotel, FaUserTie, FaSuitcaseRolling, FaUsers } from "react-icons/fa";
import { toast } from 'react-toastify';
import { ConnectForm } from '../common/ConnectForm';

const ContactUs = () => {
    const [data, setData] = useState({ name: '', phone: '', email: '', message: '' });

    const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!data.name || !data.phone || !data.email || !data.message) {
            toast.error("All fields are required.");
            return;
        }
        toast.success("Message Sent Successfully!");
        setData({ name: '', phone: '', email: '', message: '' });
    };

    return (
        <div className="bg-gray-100 py-12 px-6">
            <div className="max-w-5xl mx-auto">
                {/* Heading Section */}
                <h2 className="text-4xl font-bold text-center text-gray-800 mb-6 mt-20">
                    We're Here to Help!
                </h2>
                <p className="text-center text-gray-600 max-w-3xl mx-auto">
                    Got a travel plan in mind? Need a reliable taxi service, tour package, or hotel booking?
                    We’re just a call away! At <strong>The Best Cab by Bharat Tours & Travels</strong>,
                    we prioritize customer satisfaction and ensure seamless communication for all your travel needs.
                </p>

                {/* Contact Information Cards */}
                <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
                    <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition">
                        <FaPhoneAlt className="text-pink-600 text-4xl mx-auto mb-3" />
                        <p className="text-gray-800 font-semibold">Call Us</p>
                        <p className="text-gray-600 mt-1">
                            <a href="tel:+917976710874">+91-7976710874</a>
                        </p>
                        <p className="text-gray-600 mt-1">
                            <a href="tel:+919256810874">+91-9116710874</a>
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition">
                        <FaEnvelope className="text-pink-600 text-4xl mx-auto mb-3" />
                        <p className="text-gray-800 font-semibold">Email Us</p>
                        <p><a href="mailto:info@thebestcab.in">info@thebestcab.in</a></p>
                    </div>

                    <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition">
                        <FaMapMarkerAlt className="text-pink-600 text-4xl mx-auto mb-3" />
                        <p className="text-gray-800 font-semibold">Visit Us</p>
                        <p className="text-gray-600 mt-1">Airport Terminal-2,Near Jawahar Circle, Jaipur</p>
                    </div>
                </div>

                {/* Services Section */}
                <h3 className="text-3xl font-semibold text-center text-gray-800 mt-12">How Can We Help?</h3>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div className="flex items-center bg-white p-4 rounded-lg shadow">
                        <FaTaxi className="text-pink-600 text-3xl mr-3" />
                        <p className="text-gray-700">Book a Taxi Instantly – Local & outstation cab services, airport transfers, and city rides.</p>
                    </div>
                    <div className="flex items-center bg-white p-4 rounded-lg shadow">
                        <FaSuitcaseRolling className="text-pink-600 text-3xl mr-3" />
                        <p className="text-gray-700">Customized Tour Packages – Tailored trips to explore the best destinations in India.</p>
                    </div>
                    <div className="flex items-center bg-white p-4 rounded-lg shadow">
                        <FaHotel className="text-pink-600 text-3xl mr-3" />
                        <p className="text-gray-700">Hotel Stays & Accommodations – Comfortable & budget-friendly lodging options.</p>
                    </div>
                    <div className="flex items-center bg-white p-4 rounded-lg shadow">
                        <FaUserTie className="text-pink-600 text-3xl mr-3" />
                        <p className="text-gray-700">Tour Guide Services – Experience expert-led sightseeing with local insights.</p>
                    </div>
                    <div className="flex items-center bg-white p-4 rounded-lg shadow">
                        <FaUsers className="text-pink-600 text-3xl mr-3" />
                        <p className="text-gray-700">Corporate & Group Travel – Hassle-free transport for business trips & group tours.</p>
                    </div>
                </div>

            </div>

            <div className="mt-6 bg-gray-900 bg-opacity-80 backdrop-blur-md border border-gray-700 p-6 rounded-xl shadow-lg h-fit sticky top-8 text-white">
                <ConnectForm />
            </div>
        </div>
    );
};

export default ContactUs;
