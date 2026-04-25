"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  BellRinging,
  Signature,
  DeviceMobile,
  ShieldCheck,
  Clock,
} from "@phosphor-icons/react";

export default function AppShowcase() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const screens = ["/1.webp", "/2.webp", "/3.webp", "/4.webp", "/5.webp", "/6.webp"];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScreen((prev) => (prev + 1) % screens.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [screens.length]);

  const features = [
    {
      icon: <Clock weight="duotone" className="text-brand-lime" size={24} />,
      title: "Real-time Tracking",
      description:
        "Track your driver in real-time and get precise Location & ETAs for your pickup.",
    },
    {
      icon: <BellRinging weight="duotone" className="text-brand-lime" size={24} />,
      title: "Instant Notifications",
      description:
        "Drivers receive immediate alerts as soon as new trips are assigned to their schedule.",
    },
    {
      icon: <Signature weight="duotone" className="text-brand-lime" size={24} />,
      title: "Digital Signatures",
      description:
        "Ensure compliance and verification with electronic signatures at the end of every trip.",
    },
    {
      icon: (
        <DeviceMobile weight="duotone" className="text-brand-lime" size={24} />
      ),
      title: "Easy Scheduling",
      description:
        "Book and manage your medical trips with just a few taps on your phone.",
    },
    {
      icon: (
        <ShieldCheck weight="duotone" className="text-brand-lime" size={24} />
      ),
      title: "Secure & Reliable",
      description:
        "Built with security in mind to protect your privacy and ensure safety.",
    },
  ];

  return (
    <section id="app" className="py-24 bg-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-lime/5 rounded-full blur-[120px] -z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-lime/10 text-brand-primary px-4 py-2 rounded-full text-sm font-bold mb-6">
              <DeviceMobile weight="fill" size={18} />
              <span>MOBILE APPS NOW AVAILABLE</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-black text-brand-primary mb-8 leading-[1.1]">
              Your Care, <br />
              <span className="text-brand-lime text-6xl lg:text-7xl">
                Just a Tap Away
              </span>
            </h2>

            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
              Experience the next generation of NEMT transportation. Our mobile
              app puts you in control of your journey with real-time updates and
              seamless scheduling.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6 mb-12">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-4 rounded-2xl transition-all hover:bg-white hover:shadow-xl hover:shadow-black/5 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-lime/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-brand-primary mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-gray-500 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-12">
              <a
                href="https://apps.apple.com/us/app/future-nemt/id6758000400"
                target="_blank"
                rel="noopener noreferrer"
                className="active:scale-95 transition-transform"
              >
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  width={180}
                  height={60}
                  className="h-[52px] w-auto shadow-xl shadow-black/10 rounded-[10px]"
                />
              </a>

              <a
                href="https://play.google.com/store/apps/details?id=com.futrans.futurenemt"
                target="_blank"
                rel="noopener noreferrer"
                className="active:scale-95 transition-transform"
              >
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  width={180}
                  height={60}
                  className="h-[52px] w-auto shadow-xl shadow-black/10 rounded-[8px]"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="relative"
          >
            <div className="relative w-full max-w-[260px] mx-auto">
              {/* Decorative blobs */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-lime/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl" />

              {/* iPhone Frame */}
              <div className="relative z-10 bg-[#1A1C1E] rounded-[48px] p-2.5 shadow-2xl border-[6px] border-[#2C2E30] aspect-[9/19.5]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#1A1C1E] rounded-b-xl z-30 flex items-center justify-center">
                   <div className="w-8 h-1 bg-white/20 rounded-full" />
                </div>
                
                <div className="relative w-full h-full rounded-[36px] overflow-hidden bg-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentScreen}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.5 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={screens[currentScreen]}
                        alt={`App screen ${currentScreen + 1}`}
                        fill
                        className="object-cover"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              
              {/* Background Glow */}
              <div className="absolute inset-0 bg-brand-lime/10 blur-[100px] -z-10 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
