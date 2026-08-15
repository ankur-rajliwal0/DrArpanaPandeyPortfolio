import React from "react";
import { FiArrowRight, FiPhone, FiCheck } from "react-icons/fi";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50"
    >
      {/* Background Decorative Elements */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />

      {/* Subtle Medical Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div className="absolute right-10 top-32 text-[280px] font-bold text-teal-700">
          +
        </div>

        <div className="absolute bottom-20 left-20 text-[220px] font-bold text-blue-700">
          +
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-12 pt-28 sm:px-8 lg:px-10 lg:pt-24">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ================= LEFT CONTENT ================= */}
          <div className="max-w-2xl">

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-teal-500" />

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 sm:text-sm">
                Consultant Gastroenterologist
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl">
              Better Digestive Health.
              <span className="mt-2 block text-teal-600">
                Better Quality of Life.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Dr. Arpana Pandey is a Consultant Gastroenterologist
              specializing in the diagnosis and management of gastrointestinal,
              liver, pancreatic and hepatobiliary disorders.
            </p>

            {/* Qualifications */}
            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 shadow-sm ring-1 ring-slate-100">
                <FiCheck className="text-teal-600" />
                <span className="text-sm font-medium text-slate-700">
                  MBBS
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 shadow-sm ring-1 ring-slate-100">
                <FiCheck className="text-teal-600" />
                <span className="text-sm font-medium text-slate-700">
                  MD Medicine
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 shadow-sm ring-1 ring-slate-100">
                <FiCheck className="text-teal-600" />
                <span className="text-sm font-medium text-slate-700">
                  DM Gastroenterology
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-700"
              >
                Book a Consultation

                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#expertise"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:text-teal-700"
              >
                View Expertise
              </a>
            </div>

            {/* Phone */}
            <a
              href="tel:6378428488"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-600"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                <FiPhone />
              </span>

              <span>
                Call for Consultation{" "}
                <strong className="text-slate-700">
                  6378428488
                </strong>
              </span>
            </a>
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">

            {/* Background Circle */}
            <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-100/70 blur-2xl" />

            {/* Main Image Container */}
            <div className="relative mx-auto w-[85%] overflow-hidden rounded-[2rem] border-8 border-white bg-slate-100 shadow-2xl shadow-slate-900/10 sm:w-[75%] lg:w-[82%]">

              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85"
                alt="Professional Doctor"
                className="h-[500px] w-full object-cover object-top sm:h-[600px]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>

            {/* Floating Experience Card */}
            <div className="absolute bottom-8 left-0 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-2 sm:p-5">
              <p className="text-2xl font-bold text-teal-600">
                DM
              </p>

              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Gastroenterology
              </p>
            </div>

            {/* Floating Procedure Card */}
            <div className="absolute right-0 top-10 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:right-2 sm:p-5">
              <p className="text-2xl font-bold text-slate-900">
                1,850+
              </p>

              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Endoscopy Procedures
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 lg:flex">
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
          Scroll to explore
        </span>

        <div className="h-8 w-px bg-slate-300" />
      </div>
    </section>
  );
}

export default Hero;