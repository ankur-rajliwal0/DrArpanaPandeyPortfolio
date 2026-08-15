import React from "react";
import {
  FiUsers,
  FiCheckCircle,
  FiArrowUpRight,
  FiAward,
} from "react-icons/fi";

function ProfessionalMemberships() {
  const memberships = [
    {
      shortName: "ISG",
      title: "Indian Society of Gastroenterology",
      description:
        "Professional membership in a leading society dedicated to gastroenterology and digestive health.",
      icon: FiUsers,
    },
    {
      shortName: "IACM",
      title: "Indian Association of Clinical Medicine",
      description:
        "Professional association supporting continued learning and development in clinical medicine.",
      icon: FiAward,
    },
  ];

  return (
    <section
      id="memberships"
      className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-teal-400" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
              Professional Affiliations
            </span>

            <span className="h-px w-9 bg-teal-400" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Professional
            <span className="text-teal-400"> Memberships</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
            Active professional affiliations supporting continued academic
            learning, clinical development and knowledge in gastroenterology
            and medicine.
          </p>
        </div>

        {/* Membership Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">

          {memberships.map((membership, index) => {
            const Icon = membership.icon;

            return (
              <div
                key={membership.shortName}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-teal-400/30 hover:bg-white/[0.07] sm:p-9"
              >
                {/* Background Number */}
                <span className="absolute -right-2 -top-8 text-[120px] font-black leading-none text-white/[0.025]">
                  {index + 1}
                </span>

                <div className="relative z-10">

                  {/* Top */}
                  <div className="flex items-start justify-between gap-5">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/10 text-teal-400 transition duration-500 group-hover:bg-teal-400 group-hover:text-slate-950">
                      <Icon className="text-2xl" />
                    </div>

                    <span className="rounded-full border border-teal-400/20 bg-teal-400/5 px-3 py-1 text-xs font-bold tracking-wider text-teal-300">
                      {membership.shortName}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mt-7 text-xl font-bold text-white sm:text-2xl">
                    {membership.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {membership.description}
                  </p>

                  {/* Bottom */}
                  <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-xs font-semibold text-teal-400">
                    <FiCheckCircle />

                    <span>Professional Membership</span>

                    <FiArrowUpRight className="ml-auto transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom Statement */}
        <div className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-xs leading-5 text-slate-500">
            Professional affiliations reflect continued engagement with
            medical and gastroenterology communities.
          </p>
        </div>

      </div>
    </section>
  );
}

export default ProfessionalMemberships;