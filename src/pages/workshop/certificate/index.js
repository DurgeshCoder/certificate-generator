import Certificate from "@/components/Certificate";
import React, { useState } from "react";
import logo from "@/assets/substring_logo.png";
import signature from "@/assets/signature.png";
import axios from "axios";
import toast from "react-hot-toast";
import { Spinner } from "@/components/ui/spinner";

import { FiMail, FiPhone, FiAward } from "react-icons/fi";
import Link from "next/link";

function WorkShopCertificatePage() {
  const [showCertificate, setShowCertificate] = useState(false);
  const [certificateData, setCertificateData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    technology_id: 1,
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post("/api/generate-certificate", {
        email: formData.email,
        mobile_number: formData.phone,
        technology_id: formData.technology_id,
      });

      toast.success(response.data.message);
      console.log(response.data.data);
      setCertificateData(response.data.data);
      setShowCertificate(true);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Certificate generation failed",
      );
    } finally {
      setLoading(false);
    }
  };

  if (showCertificate && certificateData) {
    return (
      <Certificate
        logo={logo}
        certificateId={certificateData.certificateId}
        technology={certificateData.technology}
        name={certificateData.name}
        signature={signature}
        date={certificateData.workshop_date}
      />
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden
      bg-gradient-to-br from-indigo-100 via-purple-100 to-cyan-100
      dark:from-black dark:via-gray-950 dark:to-indigo-950"
    >
      {/* Glow Background Orbs */}
      <div className="absolute w-[500px] h-[500px] bg-indigo-500/30 blur-[120px] rounded-full -top-40 -left-40 animate-pulse" />
      <div className="absolute w-[400px] h-[400px] bg-cyan-400/20 blur-[120px] rounded-full bottom-0 right-0 animate-pulse" />

      {/* Card */}
      <div
        className="relative w-full max-w-lg p-10 rounded-3xl
        bg-white/70 dark:bg-gray-900/70
        backdrop-blur-xl
        border border-white/30 dark:border-gray-700/50
        shadow-[0_0_50px_rgba(99,102,241,0.35)]
        hover:shadow-[0_0_70px_rgba(99,102,241,0.55)]
        transition duration-500"
      >
        {/* Icon Header */}
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-2xl shadow-lg animate-bounce">
            <FiAward />
          </div>
        </div>

        <h2
          className="text-3xl font-extrabold text-center mb-2
          bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent"
        >
          Generate Workshop Certificate
        </h2>

        <p className="text-center mb-8 text-gray-600 dark:text-gray-400">
          Claim your participation certificate
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div className="relative">
            <FiMail className="absolute left-3 top-4 text-gray-400" />
            <input
              autoFocus
              type="email"
              name="email"
              required
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full pl-10 pr-4 py-3 rounded-xl
                bg-white/60 dark:bg-gray-800/60
                border border-gray-300/50 dark:border-gray-600
                focus:ring-2 focus:ring-indigo-500/40
                text-black
                outline-none transition"
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <FiPhone className="absolute left-3 top-4 text-gray-400" />
            <input
              type="tel"
              name="phone"
              required
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full pl-10 pr-4 py-3 rounded-xl
                bg-white/60 dark:bg-gray-800/60
                border border-gray-300/50 dark:border-gray-600
                focus:ring-2 focus:ring-cyan-500/40
                outline-none transition
                text-black
                "
            />
          </div>

          {/* Button */}
          <button
            disabled={loading}
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white
              bg-gradient-to-r from-indigo-600 to-cyan-500
              hover:scale-105 active:scale-95
              transition-all
              shadow-[0_0_25px_rgba(99,102,241,0.7)]
              flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <Spinner /> Generating...
              </>
            ) : (
              "Generate Certificate"
            )}
          </button>
        </form>

        {/* Bottom line glow */}
        <p className="text-center text-sm text-gray-500 dark:text-blue-600 mt-6">
          <Link target="_blank" href="https://substringtechnologies.com">
            {" "}
            For more information click here
          </Link>
        </p>
        <div className="mt-3 h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-40" />
      </div>
    </div>
  );
}

export default WorkShopCertificatePage;
