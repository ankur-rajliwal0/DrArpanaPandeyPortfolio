import React from "react";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiBookOpen,
} from "react-icons/fi";

function About() {
  const education = [
    {
      degree: "MBBS",
      institute: "SN Medical College, Jodhpur",
      duration: "2010 – 2016",
    },
    {
      degree: "MD Medicine",
      institute: "SN Medical College, Jodhpur",
      duration: "2018 – 2021",
    },
    {
      degree: "DM Gastroenterology",
      institute: "AIIMS Bhubaneswar",
      duration: "2023 – 2026",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* ================= IMAGE ================= */}
          <div className="relative mx-auto w-full max-w-lg">

            {/* Decorative Border */}
            <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] border border-teal-200 sm:-bottom-7 sm:-left-7" />

            {/* Image */}
            <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-900/10">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85"
                alt="Dr. Arpana Pandey"
                className="h-[520px] w-full object-cover object-top sm:h-[620px]"
              />

              {/* Bottom Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-900/60 to-transparent" />

              {/* Image Label */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-medium text-white/80">
                  Consultant Gastroenterologist
                </p>

                <h3 className="mt-1 text-2xl font-bold text-white">
                  Dr. Arpana Pandey
                </h3>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -right-3 top-8 rounded-2xl border border-white bg-white px-5 py-4 shadow-xl sm:-right-6">
              <p className="text-2xl font-bold text-teal-600">DM</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Gastroenterology
              </p>
            </div>
          </div>

          {/* ================= CONTENT ================= */}
          <div>

            {/* Section Label */}
            <div className="mb-4 flex items-center gap-2">
              <span className="h-px w-8 bg-teal-600" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
                About Dr. Arpana
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Compassionate Care.
              <span className="block text-teal-600">
                Evidence-Based Gastroenterology.
              </span>
            </h2>

            {/* Description */}
            <div className="mt-6 space-y-4 text-base leading-7 text-slate-600">
              <p>
                Dr. Arpana Pandey is a Consultant Gastroenterologist with an
                MD in Medicine and DM in Gastroenterology. Her clinical
                expertise includes gastrointestinal, hepatobiliary and
                pancreatic disorders, with experience in advanced diagnostic
                and therapeutic endoscopy.
              </p>

              <p>
                She has experience managing complex gastroenterology cases
                including inflammatory bowel disease, chronic liver disease,
                gastrointestinal bleeding and gastrointestinal malignancies.
              </p>
            </div>

            {/* Expertise Highlights */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Gastrointestinal Disorders",
                "Hepatobiliary Disorders",
                "Pancreatic Disorders",
                "Advanced Endoscopy",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <FiCheckCircle className="shrink-0 text-teal-600" />
                  {item}
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <FiBookOpen className="text-lg" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                    Academic Background
                  </p>

                  <h3 className="text-lg font-bold text-slate-900">
                    Education & Qualifications
                  </h3>
                </div>
              </div>

              {/* Education List */}
              <div className="space-y-4">
                {education.map((item, index) => (
                  <div
                    key={item.degree}
                    className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-teal-100 hover:shadow-md"
                  >
                    {/* Timeline */}
                    <div className="flex flex-col items-center">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">
                        0{index + 1}
                      </div>

                      {index !== education.length - 1 && (
                        <div className="mt-2 h-full w-px bg-slate-200" />
                      )}
                    </div>

                    {/* Details */}
                    <div className="pb-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h4 className="font-bold text-slate-900">
                          {item.degree}
                        </h4>

                        <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-semibold text-teal-700">
                          {item.duration}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.institute}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Link */}
            <a
              href="#expertise"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
            >
              Explore Areas of Expertise

              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;