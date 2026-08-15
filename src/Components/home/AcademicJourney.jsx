import React from "react";
import {
  FiBookOpen,
  FiAward,
  FiActivity,
  FiArrowRight,
} from "react-icons/fi";

function AcademicJourney() {
  const journey = [
    {
      year: "2010 – 2016",
      type: "Medical Education",
      title: "MBBS",
      institute: "SN Medical College, Jodhpur",
      description:
        "Completed undergraduate medical education, building a strong foundation in clinical medicine and patient care.",
      icon: FiBookOpen,
    },
    {
      year: "2018 – 2021",
      type: "Postgraduate Education",
      title: "MD Medicine",
      institute: "SN Medical College, Jodhpur",
      description:
        "Advanced training in internal medicine with comprehensive exposure to diagnosis and management of medical conditions.",
      icon: FiAward,
    },
    {
      year: "2021 – 2023",
      type: "Clinical Experience",
      title: "Senior Resident",
      institute: "Mahatma Gandhi Medical College, Jaipur",
      description:
        "Clinical experience in managing gastroenterology patients, including emergency and complex gastroenterology cases.",
      icon: FiActivity,
    },
    {
      year: "2023 – 2026",
      type: "Super-Specialization",
      title: "DM Gastroenterology",
      institute: "AIIMS Bhubaneswar",
      description:
        "Super-specialized training in gastroenterology with clinical exposure to gastrointestinal, hepatobiliary and pancreatic disorders.",
      icon: FiAward,
    },
  ];

  return (
    <section
      id="academic"
      className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-teal-400" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
              Academic Journey
            </span>

            <span className="h-px w-9 bg-teal-400" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            A Journey of
            <span className="text-teal-400"> Medical Excellence</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
            From medical education to super-specialized gastroenterology
            training, every stage has contributed to a comprehensive approach
            to patient care.
          </p>
        </div>

        {/* ================= TIMELINE ================= */}
        <div className="relative mx-auto mt-16 max-w-4xl">

          {/* Central Line */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-teal-400/70 via-white/10 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {journey.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 !== 0;

              return (
                <div
                  key={`${item.year}-${item.title}`}
                  className="relative md:grid md:grid-cols-2 md:gap-16"
                >

                  {/* Timeline Dot */}
                  <div className="absolute left-[1px] top-7 z-20 flex h-9 w-9 items-center justify-center rounded-full border-4 border-slate-950 bg-teal-500 text-slate-950 md:left-1/2 md:-translate-x-1/2">
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </div>

                  {/* Content */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isRight
                        ? "md:col-start-2"
                        : "md:col-start-1 md:text-right"
                    }`}
                  >
                    <div
                      className={`group inline-block w-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-left transition-all duration-500 hover:border-teal-400/30 hover:bg-white/[0.07] sm:p-7 ${
                        !isRight ? "md:text-right" : ""
                      }`}
                    >

                      {/* Year */}
                      <div
                        className={`flex items-center gap-3 ${
                          !isRight
                            ? "md:justify-end"
                            : "justify-start"
                        }`}
                      >
                        <span className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-bold tracking-wider text-teal-400">
                          {item.year}
                        </span>

                        <span className="text-xs font-medium text-slate-500">
                          {item.type}
                        </span>
                      </div>

                      {/* Icon + Title */}
                      <div
                        className={`mt-4 flex items-start gap-4 ${
                          !isRight
                            ? "md:flex-row-reverse"
                            : ""
                        }`}
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                          <Icon className="text-xl" />
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-white sm:text-2xl">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-sm font-medium text-teal-300">
                            {item.institute}
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-4 text-sm leading-6 text-slate-400">
                        {item.description}
                      </p>

                      {/* Arrow */}
                      <div
                        className={`mt-5 flex items-center gap-2 text-xs font-semibold text-teal-400 ${
                          !isRight
                            ? "md:justify-end"
                            : ""
                        }`}
                      >
                        <span>Professional Development</span>

                        <FiArrowRight
                          className={`transition-transform duration-300 group-hover:translate-x-1 ${
                            !isRight ? "md:rotate-180" : ""
                          }`}
                        />
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mx-auto mt-16 max-w-2xl border-t border-white/10 pt-7 text-center">
          <p className="text-sm leading-6 text-slate-500">
            Continuous academic and clinical development in the field of
            gastroenterology and advanced endoscopic care.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AcademicJourney;