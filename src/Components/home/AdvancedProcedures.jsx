import React from "react";
import {
  FiArrowUpRight,
  FiActivity,
  FiCircle,
  FiLayers,
} from "react-icons/fi";
import UpperGIEndoscopy from "../../assets/Images/Upper GI Endoscopy.jpg"
import Colonoscopy from "../../assets/Images/Colonoscopy.jpg"
import ERCP from "../../assets/Images/ERCP.jpg"
import EUS from "../../assets/Images/EUS.jpg"

function AdvancedProcedures() {
const procedures = [
  {
    number: "01",
    icon: FiActivity,
    title: "Upper GI Endoscopy",
    count: "1,850+",
    countLabel: "Procedures Performed",
    description:
      "Diagnostic and therapeutic upper gastrointestinal endoscopy for comprehensive evaluation and management of upper GI conditions.",
    image: UpperGIEndoscopy,
  },
  {
    number: "02",
    icon: FiLayers,
    title: "Colonoscopy",
    count: "1,240+",
    countLabel: "Procedures Performed",
    description:
      "Diagnostic and therapeutic colonoscopy for evaluation of the lower gastrointestinal tract.",
    image: Colonoscopy,
  },
  {
    number: "03",
    icon: FiCircle,
    title: "ERCP",
    count: "120",
    countLabel: "Procedures",
    description:
      "Endoscopic Retrograde Cholangiopancreatography for advanced evaluation and management of pancreatobiliary conditions.",
    image: ERCP,
    details: [
      "80 Independently Performed",
      "40 Assisted",
    ],
  },
  {
    number: "04",
    icon: FiActivity,
    title: "EUS",
    count: "80",
    countLabel: "Procedures",
    description:
      "Endoscopic ultrasound experience including diagnostic procedures and EUS-guided interventions.",
    image: EUS,
    details: [
      "50 Diagnostic",
      "30 EUS-guided FNA/FNB",
      "4 EUS-guided Cystogastrostomy",
    ],
  },
];

  return (
    <section
      id="procedures"
      className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="absolute right-[-180px] top-[-180px] h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute bottom-[-200px] left-[-200px] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ================= HEADER ================= */}
        <div className="max-w-3xl">

          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-teal-400" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
              Advanced Procedures
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Advanced Endoscopy
            <span className="block text-teal-400">
              & Procedures
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Extensive procedural experience across diagnostic and therapeutic
            gastroenterology, with specialized experience in endoscopy,
            colonoscopy, ERCP and EUS.
          </p>
        </div>

        {/* ================= PROCEDURES ================= */}
        <div className="mt-14 space-y-5">

          {procedures.map((procedure) => {
            const Icon = procedure.icon;

            return (
              <div
                key={procedure.title}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-all duration-500 hover:border-teal-400/30 hover:bg-white/[0.07]"
              >
                <div className="grid lg:grid-cols-[280px_1fr]">

                  {/* ================= IMAGE ================= */}
                  <div className="relative h-60 overflow-hidden lg:h-auto">
                    <img
                      src={procedure.image}
                      alt={procedure.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 to-slate-950/10 lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/30" />

                    {/* Number */}
                    <span className="absolute left-5 top-5 text-sm font-bold tracking-widest text-white/80">
                      {procedure.number}
                    </span>
                  </div>

                  {/* ================= CONTENT ================= */}
                  <div className="flex flex-col justify-center p-7 sm:p-8 lg:p-10">

                    <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">

                      {/* Main Info */}
                      <div className="max-w-2xl">

                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                            <Icon className="text-xl" />
                          </div>

                          <h3 className="text-2xl font-bold text-white sm:text-3xl">
                            {procedure.title}
                          </h3>
                        </div>

                        <p className="mt-4 text-sm leading-6 text-slate-400 sm:text-base">
                          {procedure.description}
                        </p>

                        {/* Details */}
                        {procedure.details && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {procedure.details.map((detail) => (
                              <span
                                key={detail}
                                className="rounded-full border border-teal-400/20 bg-teal-400/5 px-3 py-1.5 text-xs font-medium text-teal-300"
                              >
                                {detail}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Procedure Count */}
                      <div className="shrink-0 md:min-w-[170px] md:border-l md:border-white/10 md:pl-8">

                        <p className="text-4xl font-bold tracking-tight text-teal-400 sm:text-5xl">
                          {procedure.count}
                        </p>

                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                          {procedure.countLabel}
                        </p>

                        <a
                          href="#contact"
                          className="group/link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-teal-400"
                        >
                          Consultation

                          <FiArrowUpRight className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1" />
                        </a>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= BOTTOM NOTE ================= */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-5 text-slate-500">
            Procedural experience reflects the numbers documented in the
            professional profile. Individual treatment and procedure
            suitability depends on clinical evaluation.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AdvancedProcedures;