"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, AlertCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    plan: "Student Thali",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Validation
    if (!formData.name.trim()) {
      setErrorMsg("Full Name is required.");
      return;
    }
    
    // Quick regex for a basic 10-digit Indian phone number pattern (ignoring +91 for simplicity)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.trim())) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }

    setStatus("loading");

    try {
      const { error } = await supabase
        .from("enquiries")
        .insert([
          {
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            plan: formData.plan,
            message: formData.message,
            status: "new", // Assuming simple default status
          },
        ]);

      if (error) {
        throw error;
      }
      
      setStatus("success");
      setFormData({ name: "", phone: "", email: "", plan: "Student Thali", message: "" });
    } catch (err: any) {
      console.error("Supabase insert error:", err);
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[#FFFBF5] to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Column: Contact Info */}
          <div className="lg:w-2/5 md:bg-zinc-950 bg-zinc-900 text-white p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#15803D] rounded-full blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F97316] rounded-full blur-[80px] opacity-20 translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="relative z-10">
              <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-4 drop-shadow-sm">
                Ready to Join <span className="text-[#F97316]">Chatore</span>Nation?
              </h2>
              <p className="text-zinc-400 mb-10 text-lg">
                Drop your details or reach out directly. We&apos;d love to serve you fresh home-style meals!
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-800 rounded-lg text-[#F97316]"><MapPin className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold text-zinc-100">Location</h4>
                    <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                      123 Khaana Gali, Foodie Hub Zone,<br />
                      New Delhi, India, 110001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-800 rounded-lg text-[#F97316]"><Phone className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold text-zinc-100">Phone</h4>
                    <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                      +91 91111 68464
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-800 rounded-lg text-[#F97316]"><Mail className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold text-zinc-100">Email</h4>
                    <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                      hello@chatorenation.in
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-800 rounded-lg text-[#F97316]"><Clock className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-bold text-zinc-100">Working Hours</h4>
                    <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                      Mon – Sat: 10:00 AM – 8:00 PM<br />
                      Sun: Deliveries Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 relative z-10 w-full">
              <a 
                href="https://wa.me/919111168464" 
                target="_blank" 
                rel="noreferrer"
                className="w-full py-4 rounded-xl font-bold bg-[#25D366] text-white hover:bg-green-600 transition-colors shadow-lg flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-6 h-6 fill-current" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:w-3/5 p-10 lg:p-14 bg-white relative">
            <h3 className="font-poppins text-2xl font-bold text-zinc-900 mb-6">Send an Enquiry</h3>

            {status === "success" ? (
              <div className="bg-green-50 border border-green-200 p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-4">
                  🎉
                </div>
                <h4 className="font-poppins text-2xl font-bold text-[#14532D] mb-2">Enquiry received!</h4>
                <p className="text-green-800">
                  Thank you for reaching out. Our team will review your requirements and call you within 2 hours to confirm your plan. 
                </p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="mt-8 px-6 py-2 bg-white border border-green-200 text-green-700 rounded-full font-medium hover:bg-green-50 transition-colors"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} suppressHydrationWarning className="space-y-5">
                
                {errorMsg && (
                  <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r flex gap-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm font-medium">{errorMsg}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-zinc-700">Full Name <span className="text-red-500">*</span></label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-zinc-50 focus:bg-white"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-sm font-medium text-zinc-700">Phone Number <span className="text-red-500">*</span></label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-zinc-50 focus:bg-white"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-sm font-medium text-zinc-700">Email <span className="text-zinc-400 font-normal">(Optional)</span></label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-zinc-50 focus:bg-white"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="plan" className="text-sm font-medium text-zinc-700">Select Plan</label>
                    <select
                      id="plan"
                      name="plan"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-zinc-50 focus:bg-white text-zinc-800"
                      value={formData.plan}
                      onChange={handleChange}
                    >
                      <option value="Student Thali">Student Thali - ₹1500/m</option>
                      <option value="Working Professional">Working Professional - ₹2500/m</option>
                      <option value="Premium Bhojan">Premium Bhojan - ₹3500/m</option>
                      <option value="Weekend Special">Weekend Special - ₹800/m</option>
                      <option value="Monthly Feast">Monthly Feast - ₹4500/m</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-zinc-700">Message / Special Request <span className="text-zinc-400 font-normal">(Optional)</span></label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all bg-zinc-50 focus:bg-white resize-none"
                    placeholder="Any allergies? Preferred delivery timings?"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-4 rounded-xl font-bold text-white bg-[#F97316] hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl disabled:bg-opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending Enquiry...
                      </>
                    ) : (
                      "Submit Enquiry"
                    )}
                  </button>
                  <p className="text-zinc-400 text-xs text-center mt-3">
                    Your information is secure. We never spam.
                  </p>
                </div>

              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
