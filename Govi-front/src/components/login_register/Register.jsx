import React, { useState } from "react";
import mainlogo from "../../assets/mainlogo.png";

import { Link } from "react-router-dom";

const Register = () => {
    const [accountType, setAccountType] = useState("Buyer");
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        farmName: "",
        farmLocation: "",
        farmDescription: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.fullName) newErrors.fullName = "Full Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!formData.phone) newErrors.phone = "Phone Number is required";
        if (!formData.password) newErrors.password = "Password is required";
        if (formData.password !== formData.confirmPassword)
            newErrors.confirmPassword = "Passwords do not match";

        if (accountType === "Farmer") {
            if (!formData.farmName) newErrors.farmName = "Farm Name is required";
            if (!formData.farmLocation)
                newErrors.farmLocation = "Farm Location is required";
            if (!formData.farmDescription)
                newErrors.farmDescription = "Farm Description is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        console.log("Form submitted:", formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center  p-4">
            <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-6 md:p-8 border border-green-200">
                <img src={mainlogo} className="w-20 h-20 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-green-700 mb-5 text-center">
                    Create Your Account
                </h2>

                {/* Account Type */}
                <div className="mb-4">
                    <label className="block mb-1 text-gray-700 font-medium">Account Type</label>
                    <select
                        value={accountType}
                        onChange={(e) => setAccountType(e.target.value)}
                        className="w-full p-2 rounded-xl border border-green-300 bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-700 font-medium transition text-sm"
                    >
                        <option value="Buyer">Buyer</option>
                        <option value="Farmer">Farmer</option>
                    </select>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.fullName ? "border-red-400" : "border-green-200"
                                }`}
                        />
                        {errors.fullName && (
                            <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.email ? "border-red-400" : "border-green-200"
                                }`}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.phone ? "border-red-400" : "border-green-200"
                                }`}
                        />
                        {errors.phone && (
                            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.password ? "border-red-400" : "border-green-200"
                                }`}
                        />
                        <span
                            className="absolute right-3 top-2.5 text-gray-500 cursor-pointer select-none text-xs"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </span>
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.confirmPassword ? "border-red-400" : "border-green-200"
                                }`}
                        />
                        {errors.confirmPassword && (
                            <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                        )}
                    </div>

                    {/* Farmer Fields */}
                    {accountType === "Farmer" && (
                        <>
                            <div>
                                <input
                                    type="text"
                                    name="farmName"
                                    placeholder="Farm Name"
                                    value={formData.farmName}
                                    onChange={handleChange}
                                    className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.farmName ? "border-red-400" : "border-green-200"
                                        }`}
                                />
                                {errors.farmName && (
                                    <p className="text-red-500 text-xs mt-1">{errors.farmName}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="text"
                                    name="farmLocation"
                                    placeholder="Farm Location"
                                    value={formData.farmLocation}
                                    onChange={handleChange}
                                    className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.farmLocation ? "border-red-400" : "border-green-200"
                                        }`}
                                />
                                {errors.farmLocation && (
                                    <p className="text-red-500 text-xs mt-1">{errors.farmLocation}</p>
                                )}
                            </div>

                            <div>
                                <textarea
                                    name="farmDescription"
                                    placeholder="Farm Description"
                                    value={formData.farmDescription}
                                    onChange={handleChange}
                                    className={`w-full p-2 text-sm border rounded-xl shadow-inner focus:ring-2 focus:ring-green-400 transition ${errors.farmDescription ? "border-red-400" : "border-green-200"
                                        }`}
                                    rows="3"
                                ></textarea>
                                {errors.farmDescription && (
                                    <p className="text-red-500 text-xs mt-1">{errors.farmDescription}</p>
                                )}
                            </div>
                        </>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white p-2 rounded-xl font-bold text-sm hover:from-green-600 hover:to-green-700 shadow-md transition"
                    >
                        Register
                    </button>

                    <div className="text-center mt-4">
                        <p className="text-sm text-gray-600">
                            Already have an account?{" "}
                            <Link to="/login"><button

                                className="text-green-600 font-semibold underline hover:text-green-700 transition"
                            >
                                Login here
                            </button></Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
