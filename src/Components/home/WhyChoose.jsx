import React from "react";
import {
  FiAward,
  FiActivity,
  FiCheckCircle,
  FiUsers,
  FiArrowUpRight,
} from "react-icons/fi";
import WhyChooseImg from "../../assets/Images/Aparnapandey3.png"

function WhyChoose() {
  const reasons = [
    {
      icon: FiAward,
      title: "Advanced Training",
      description:
        "DM Gastroenterology training from AIIMS Bhubaneswar with specialized academic and clinical training in gastroenterology.",
    },
    {
      icon: FiActivity,
      title: "Advanced Procedural Experience",
      description:
        "Experience in advanced diagnostic and therapeutic endoscopy, including upper GI endoscopy, colonoscopy, ERCP and EUS.",
    },
    {
      icon: FiCheckCircle,
      title: "Evidence-Based Practice",
      description:
        "A commitment to evidence-based practice with a focus on high-quality patient outcomes.",
    },
    {
      icon: FiUsers,
      title: "Multidisciplinary Care",
      description:
        "Experience in multidisciplinary patient care and management of complex gastroenterology cases.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28">
      {/* Background Decoration */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* ================= LEFT IMAGE ================= */}
          <div className="relative mx-auto w-full max-w-lg lg:mx-0">

            {/* Decorative Frame */}
            <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] border border-teal-200 sm:-bottom-7 sm:-left-7" />

            {/* Image */}
            <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-900/10">
              <img
                src={WhyChooseImg}
                alt="Doctor consulting with patient"
                className="h-[480px] w-full object-cover sm:h-[560px]"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

              {/* Bottom Content */}
              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
                  Patient-Centered Care
                </p>

                <h3 className="mt-2 max-w-sm text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Specialized care with a focus on better patient outcomes.
                </h3>
              </div>
            </div>

            {/* Floating Credential */}
            <div className="absolute -right-3 top-8 rounded-2xl border border-white bg-white px-5 py-4 shadow-xl sm:-right-6">
              <p className="text-2xl font-bold text-teal-600">
                DM
              </p>

              <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Gastroenterology
              </p>
            </div>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div>

            {/* Label */}
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-9 bg-teal-600" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
                Why Choose Specialized Care
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Experience, Expertise &
              <span className="block text-teal-600">
                Comprehensive Care
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Gastroenterology care requires careful evaluation, specialized
              expertise and an individualized approach. Dr. Arpana Pandey's
              clinical experience spans complex gastrointestinal,
              hepatobiliary and pancreatic disorders.
            </p>

            {/* Reasons */}
            <div className="mt-9 space-y-5">
              {reasons.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex gap-4 rounded-2xl border border-transparent p-3 transition duration-300 hover:border-teal-100 hover:bg-white hover:shadow-sm"
                  >
                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition duration-300 group-hover:bg-teal-600 group-hover:text-white">
                      <Icon className="text-xl" />
                    </div>

                    {/* Content */}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold tracking-widest text-teal-500">
                          0{index + 1}
                        </span>

                        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 border-t border-slate-200 pt-7">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-700"
              >
                Book a Consultation

                <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;