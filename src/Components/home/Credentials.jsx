import React from "react";
import { FiAward, FiActivity, FiHeart, FiTarget } from "react-icons/fi";

function Credentials() {
  const credentials = [
    {
      icon: FiAward,
      number: "DM",
      title: "Gastroenterology",
      subtitle: "AIIMS Bhubaneswar",
    },
    {
      icon: FiActivity,
      number: "1,850+",
      title: "Upper GI Endoscopies",
      subtitle: "Diagnostic & Therapeutic",
    },
    {
      icon: FiHeart,
      number: "1,240+",
      title: "Colonoscopies",
      subtitle: "Diagnostic & Therapeutic",
    },
    {
      icon: FiTarget,
      number: "120",
      title: "ERCP Procedures",
      subtitle: "Advanced Endoscopic Care",
    },
  ];

  return (
    <section className="relative bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Credentials Wrapper */}
        <div className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-900/5 sm:grid-cols-2 lg:grid-cols-4">

          {credentials.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative flex items-center gap-4 px-6 py-7 transition duration-300 hover:bg-teal-50/50 sm:px-7 lg:flex-col lg:items-start lg:px-8 ${
                  index !== credentials.length - 1
                    ? "border-b border-slate-100 sm:border-r lg:border-b-0"
                    : ""
                }`}
              >
                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <Icon className="text-xl" />
                </div>

                {/* Content */}
                <div>
                  <p className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    {item.number}
                  </p>

                  <h3 className="mt-1 text-sm font-semibold text-slate-700">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small Trust Text */}
        <div className="mt-5 text-center">
          <p className="text-xs font-medium tracking-wide text-slate-400">
            Advanced Gastroenterology Care • Evidence-Based Practice •
            Patient-Centered Approach
          </p>
        </div>

      </div>
    </section>
  );
}

export default Credentials;