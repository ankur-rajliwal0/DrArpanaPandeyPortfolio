import React from "react";
import {
  FiActivity,
  FiDroplet,
  FiHeart,
  FiLayers,
  FiShield,
  FiSearch,
  FiArrowUpRight,
} from "react-icons/fi";

import GastrointestinalBleeding from "../../assets/Images/Gastrointestinal-Bleeding-drhc-dubai.webp";
import LiverCirrhosis from "../../assets/Images/cirrhosis.jpg";
import InflammatoryBowelDisease from "../../assets/Images/inflammatory bowel disease graphic large.png";
import PancreatobiliaryDisorders from "../../assets/Images/pancreaticobiliary-disorders.jpg";
import FunctionalGIDisorders from "../../assets/Images/Functional GI Disorders.jpg";
import AdvancedEndoscopy from "../../assets/Images/Advanced Endoscopy.jpg";

function AreaOfExperties() {
  const expertise = [
    {
      icon: FiDroplet,
      title: "Gastrointestinal Bleeding",
      description:
        "Evaluation and management of acute gastrointestinal bleeding and portal hypertension.",
      image: GastrointestinalBleeding,
    },
    {
      icon: FiHeart,
      title: "Liver & Cirrhosis",
      description:
        "Diagnosis and management of chronic liver disease and cirrhosis.",
      image: LiverCirrhosis,
    },
    {
      icon: FiActivity,
      title: "Inflammatory Bowel Disease",
      description:
        "Clinical care for inflammatory bowel disease including Ulcerative Colitis and Crohn’s disease.",
      image: InflammatoryBowelDisease,
    },
    {
      icon: FiLayers,
      title: "Pancreatobiliary Disorders",
      description:
        "Evaluation and management of disorders affecting the pancreas and biliary system.",
      image: PancreatobiliaryDisorders,
    },
    {
      icon: FiShield,
      title: "Functional GI Disorders",
      description:
        "Comprehensive evaluation and management of functional gastrointestinal disorders.",
      image: FunctionalGIDisorders,
    },
    {
      icon: FiSearch,
      title: "Advanced Endoscopy",
      description:
        "Experience in advanced diagnostic and therapeutic endoscopic procedures.",
      image: AdvancedEndoscopy,
    },
  ];

  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-teal-50 blur-3xl" />

      <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-teal-600" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
              Areas of Expertise
            </span>

            <span className="h-px w-8 bg-teal-600" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Specialized Gastrointestinal
            <span className="block text-teal-600">
              Care
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Comprehensive gastroenterology care focused on the diagnosis and
            management of gastrointestinal, liver, pancreatic and
            hepatobiliary disorders.
          </p>
        </div>

        {/* ================= EXPERTISE GRID ================= */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {expertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-teal-100 hover:shadow-xl hover:shadow-teal-900/5"
              >

                {/* ================= IMAGE ================= */}
                <div className="relative h-52 overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                  {/* Number */}
                  <span className="absolute right-5 top-4 text-4xl font-bold text-white/80">
                    0{index + 1}
                  </span>

                  {/* Icon */}
                  <div className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/90 text-teal-600 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:bg-teal-600 group-hover:text-white">
                    <Icon className="text-xl" />
                  </div>
                </div>

                {/* ================= CONTENT ================= */}
                <div className="p-6">

                  <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-teal-700">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  {/* Bottom Arrow */}
                  <div className="mt-6 flex items-center text-teal-600">

                    <span className="h-px w-8 bg-teal-200 transition-all duration-500 group-hover:w-12 group-hover:bg-teal-600" />

                    <FiArrowUpRight
                      className="ml-2 text-lg opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                    />

                  </div>
                </div>

                {/* Hover Decoration */}
                <div className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-teal-50 opacity-0 transition-all duration-500 group-hover:opacity-100" />

              </div>
            );
          })}
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <div className="mt-12 flex justify-center">

          <a
            href="#procedures"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-teal-200 hover:text-teal-700 hover:shadow-md"
          >
            Explore Advanced Procedures

            <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>

        </div>

      </div>
    </section>
  );
}

export default AreaOfExperties;