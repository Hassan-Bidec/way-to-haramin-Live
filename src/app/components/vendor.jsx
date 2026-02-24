"use client";
import React, { useState, useEffect, useRef } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { BsFillEyeFill, BsFillEyeSlashFill } from "react-icons/bs";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { vendorApi, getCountryAndCities, verifyVendorOtp } from "@/lib/api"; // verifyCustomerOtp add kiya
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { IoClose } from "react-icons/io5";

export default function VendorAuth() {
  const { t } = useTranslation();
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false); // OTP verify loading state
  const [otpModal, setOtpModal] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  // Cities states
  const [cityList, setCityList] = useState([]);
  const [cityInput, setCityInput] = useState("");
  const [filteredCities, setFilteredCities] = useState([]);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [showCityArrow, setShowCityArrow] = useState(false);
  const [partnerId, setPartnerId] = useState(null);
  const [errors, setErrors] = useState({});


  const [form, setForm] = useState({
    business_name: "",
    city_id: "",
    contact_no: "",
    registration_no: "",
    email: "",
    name: "",
    password: "",
    contract_start_date: new Date().toISOString().split("T")[0],
    contract_end_date: "2027-12-31",
  });

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Username is required";
    if (!form.business_name.trim()) newErrors.business_name = "Business name is required";

    if (!form.contact_no) {
      newErrors.contact_no = "Contact number is required";
    } else if (form.contact_no.length > 14) {
      newErrors.contact_no = "Contact no must not be greater than 14 digits";
    }

    if (!form.city_id) newErrors.city_id = "Please select a city from the list";
    if (!form.registration_no) newErrors.registration_no = "Registration number is required";
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  useEffect(() => {
    const fetchCities = async () => {
      try {
        const data = await getCountryAndCities();
        const cities = data?.data?.cities || [];
        setCityList(cities);
        setFilteredCities(cities);
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    };
    fetchCities();
  }, []);

  const handleCityInput = (value) => {
    setCityInput(value);
    if (value.trim() === "") {
      setFilteredCities(cityList);
      setShowCityDropdown(false);
    } else {
      const filtered = cityList.filter((city) =>
        city.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredCities(filtered);
      setShowCityDropdown(filtered.length > 0);
    }
  };

  const selectCity = (city) => {
    setCityInput(city.name);
    setForm({ ...form, city_id: city.id });
    setShowCityDropdown(false);
    setShowCityArrow(false);
  };

  const toggleCityDropdown = () => {
    if (!showCityDropdown) {
      setFilteredCities(cityList);
      setShowCityDropdown(true);
      setShowCityArrow(true);
    } else {
      setShowCityDropdown(false);
      setShowCityArrow(false);
    }
  };

  // --- Step 1: Register Vendor ---
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await vendorApi(form);

      if (response.status === true || response.status === "true") {
        const id = response?.data?.id;
        if (!id) {
          toast.error("Partner ID not received from server");
          return;
        }
        setPartnerId(id);
        setOtpModal(true);
        toast.success("Registered successfully! Verify OTP.");
      } else {
        if (typeof response.message === "object") {
          const apiErrors = {};
          Object.entries(response.message).forEach(([key, value]) => {
            apiErrors[key] = Array.isArray(value) ? value[0] : value;
          });
          setErrors(apiErrors);
        } else {
          toast.error(response.message || "Registration failed");
        }
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };


  // --- Step 2: Verify OTP ---
  const handleVerifyOtp = async () => {
    const otpCode = otp.join("");

    if (otpCode.length < 6) {
      toast.error("Please enter complete 6-digit OTP");
      return;
    }

    if (!partnerId) {
      toast.error("Session expired. Please register again.");
      return;
    }

    setVerifying(true);
    try {
      // 1. Sahi Payload banayein
      const payload = {
        contact_no: form.contact_no,
        partner_id: partnerId, // Ye state se aa raha hai jo register ke waqt set hui thi
        otp_code: otpCode,
      };

      console.log("Sending Payload for Verification:", payload);

      // 2. API call karein
      const response = await verifyVendorOtp(payload);

      console.log("Verification Response:", response);

      if (response.success || response.status === true || response.status === "true") {
        toast.success("Account verified successfully!");
        setOtpModal(false);

        // External link ke liye window.location use karein
        setTimeout(() => {
          window.location.href = "https://waytoharamain.com/backend/admin";
        }, 1500); // 1.5 second ka delay taake user toast message dekh sake

      } else {
        toast.error(response.message || "Invalid OTP");
      }
    } catch (error) {
      console.error("OTP Verification Error:", error);
      toast.error("OTP Verification failed");
    } finally {
      setVerifying(false);
    }
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (!value && e.nativeEvent.inputType !== "deleteContentBackward") return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1].focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <section className="flex flex-col md:flex-row min-h-screen w-full">
      <ToastContainer position="top-right" autoClose={3000} theme="light" />

      {/* LEFT SIDE VISUALS */}
      <div className="md:w-1/2 h-screen flex flex-col justify-between items-center bg-cover bg-center fixed top-0 left-0 md:flex hidden"
        style={{ backgroundImage: "url('/bgimg.png')" }}>
        <div className="absolute top-4 left-4 z-20">
          <Link href="/"><button className="border border-white text-white px-5 py-2 rounded-md hover:bg-white/20 transition">{t("Back to Home")}</button></Link>
        </div>
        <div className="w-full flex flex-col items-center p-6 mt-10">
          <img src="/logo11.png" alt="logo" className="h-20 md:h-24 object-contain" />
          <p className="mt-2 text-white text-center md:text-2xl font-light px-10">{t("Partner with us and grow your fleet business globally.")}</p>
        </div>
        <img src="/cars2.png" alt="car" className="w-[95%] md:h-[500px] object-contain -mt-20" />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="md:ml-[50%] w-full md:w-[50%] h-screen overflow-y-auto px-6 md:px-12 py-10 auth-scrollbar">
        <form onSubmit={handleRegister} className="w-full max-w-lg space-y-4">
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-2">{isLogin ? t("Vendor Login") : t("Become a Vendor")}</h1>
            <p className="text-gray-600">{t("Register your company.")}</p>
          </div>

          {!isLogin && (
            <div className="space-y-4">
              <div className="flex gap-4 flex-col md:flex-row">
                <div className="md:w-1/2">
                  <label className="block mb-1 text-sm font-semibold">Username</label>
                  <input type="text" required className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder="Name" onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setErrors({ ...errors, name: "" });
                    }} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div className="md:w-1/2">
                  <label className="block mb-1 text-sm font-semibold">Business Name</label>
                  <input type="text" required className="w-full p-2 border border-gray-300 rounded-md"
                    placeholder="Business Name" onChange={(e) => {
                      setForm({ ...form, business_name: e.target.value });
                      setErrors({ ...errors, business_name: "" });
                    }} />
                  {errors.business_name && <p className="text-red-500 text-xs mt-1">{errors.business_name}</p>}
                </div>
              </div>

              <div className="flex gap-4 flex-col md:flex-row">
                <div className="md:w-1/2">
                  <label className="block mb-1 text-sm font-semibold">Contact No</label>

                  <PhoneInput
                    country="sa"
                    onlyCountries={["sa"]}   // ✅ sirf Saudi
                    disableDropdown={true}   // ✅ dropdown band
                    countryCodeEditable={false} // ✅ +966 change nahi ho sakta
                    inputClass="!w-full !p-2 !pl-12 !border !border-gray-300 !rounded-md"
                    onChange={(phone) => {
                      setForm({ ...form, contact_no: phone });
                      setErrors({ ...errors, contact_no: "" });
                    }}
                  />
                  {errors.contact_no && (
                    <p className="text-red-500 text-xs mt-1">{errors.contact_no}</p>
                  )}
                </div>


                <div className="md:w-1/2 relative">
                  <label className="block mb-1 text-sm font-semibold">City</label>
                  <div className="relative">
                    <input type="text" required className="w-full p-2 pr-10 border border-gray-300 rounded-md outline-[#206D69]"
                      value={cityInput} onChange={(e) => handleCityInput(e.target.value)}
                      onFocus={() => { setShowCityDropdown(true); setShowCityArrow(true); }}
                      onBlur={() => setTimeout(() => setShowCityDropdown(false), 200)}
                      placeholder="Search and Select City"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400" onClick={toggleCityDropdown}>
                      {showCityArrow && showCityDropdown ? <FiChevronUp /> : <FiChevronDown />}
                    </div>
                  </div>
                  {showCityDropdown && (
                    <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-y-auto mt-1">
                      {filteredCities.map((city) => (
                        <div key={city.id} className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => selectCity(city)}>
                          {city.name}
                        </div>
                      ))}
                    </div>
                  )}
                  {errors.city_id && (
                    <p className="text-red-500 text-xs mt-1">{errors.city_id}</p>
                  )}
                </div>
              </div>

              <div className="flex gap-4 flex-col md:flex-row">
                <div className="md:w-1/2">
                  <label className="block mb-1 text-sm font-semibold">Registration No</label>
                  <input type="text" required className="w-full p-2 border border-gray-300 rounded-md"
                    onChange={(e) => {
                      setForm({ ...form, registration_no: e.target.value });
                      setErrors({ ...errors, registration_no: "" });
                    }} />
                     {errors.registration_no && (
                    <p className="text-red-500 text-xs mt-1">{errors.registration_no}</p>
                  )}
                </div>
                <div className="md:w-1/2">
                  <label className="block mb-1 text-sm font-semibold">Email</label>
                  <input type="email" required className="w-full p-2 border border-gray-300 rounded-md"
                      onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setErrors({ ...errors, email: "" });
                    }} />
                     {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="flex gap-4 flex-col md:flex-row">
                <div className="md:w-1/2">
                  <label className="block mb-1 text-sm font-semibold">Contract Start Date</label>
                  <input type="date" className="w-full p-2 border border-gray-300 rounded-md"
                    value={form.contract_start_date} onChange={(e) => setForm({ ...form, contract_start_date: e.target.value })} />
                </div>
                <div className="md:w-1/2">
                  <label className="block mb-1 text-sm font-semibold">Contract End Date</label>
                  <input type="date" className="w-full p-2 border border-gray-300 rounded-md"
                    value={form.contract_end_date} onChange={(e) => setForm({ ...form, contract_end_date: e.target.value })} />
                </div>
              </div>

              <div className="relative">
                <label className="block mb-1 text-sm font-semibold">Password</label>
                <input type={showPassword ? "text" : "password"} required className="w-full p-2 border border-gray-300 rounded-md outline-[#206D69]"
                  onChange={(e) => {
                    setForm({ ...form, password: e.target.value });
                    setErrors({ ...errors, password: "" });
                  }} />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                )}
                <span onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-9 cursor-pointer text-gray-500">
                  {showPassword ? <BsFillEyeFill size={20} /> : <BsFillEyeSlashFill size={20} />}
                </span>
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full py-3 bg-[#206D69] text-white rounded-md font-bold hover:bg-[#175953] transition">
            {loading ? "Processing..." : "Register as Vendor"}
          </button>
        </form>
      </div>

      {/* OTP MODAL */}
 {otpModal && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100]">
    <div className="bg-white p-8 rounded-2xl shadow-xl w-[90%] max-w-md text-center relative">
      
      {/* X Close Button */}
      <button
        onClick={() => setOtpModal(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-2xl"
      >
        <IoClose />
      </button>

      <h2 className="text-2xl font-bold mb-4">
        {t("Verify Your Account")}
      </h2>

      <div className="flex justify-center gap-2 mb-6">
        {otp.map((_, i) => (
          <input
            key={i}
            type="text"
            maxLength={1}
            ref={el => inputRefs.current[i] = el}
            value={otp[i]}
            className="w-12 h-12 border border-gray-300 rounded text-center text-xl font-bold focus:border-[#206D69] outline-none"
            onChange={(e) => handleOtpChange(e, i)}
            onKeyDown={(e) => handleOtpKeyDown(e, i)}
          />
        ))}
      </div>

      <button
        onClick={handleVerifyOtp}
        disabled={verifying}
        className="w-full bg-[#206D69] text-white py-3 rounded-lg font-bold hover:bg-[#175953] transition disabled:opacity-50"
      >
        {verifying ? "Verifying..." : "Verify OTP"}
      </button>
    </div>
  </div>
)}

    </section>
  );
}