import React from "react";
import {
  FiAward,
  FiCalendar,
  FiMapPin,
  FiArrowUpRight,
  FiMic,
} from "react-icons/fi";

function AwardsConferences() {
  const awards = [
    {
      position: "1st Prize",
      title: "Poster Presentation",
      event: "DNB Gastroenterology Conference",
      icon: FiAward,
    },
    {
      position: "2nd Prize",
      title: "Quiz Competition",
      event: "Gastroenterology Quiz",
      icon: FiAward,
    },
  ];

  const conferences = [
    {
      year: "2025",
      title: "National Conference of Indian Society of Gastroenterology",
      location: "New Delhi",
      type: "Conference",
    },
    {
      year: "2025",
      title: "International Gastroenterology Conference",
      location: "Academic Conference",
      type: "Conference",
    },
    {
      year: "2025",
      title: "Endoscopy & Therapeutic Gastroenterology Workshop",
      location: "Academic Workshop",
      type: "Workshop",
    },
    {
      year: "2024",
      title: "National Gastroenterology Conference",
      location: "Academic Conference",
      type: "Conference",
    },
    {
      year: "2024",
      title: "Advanced Endoscopy Workshop",
      location: "Hands-on Workshop",
      type: "Workshop",
    },
  ];

  return (
    <section
      id="awards"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Background */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal-50 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-teal-600" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
              Academic Recognition
            </span>

            <span className="h-px w-9 bg-teal-600" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Awards &
            <span className="text-teal-600"> Conferences</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Recognition for academic excellence and continued participation
            in professional gastroenterology conferences and workshops.
          </p>
        </div>

        {/* ================= AWARDS ================= */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">

          {awards.map((award) => {
            const Icon = award.icon;

            return (
              <div
                key={award.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-teal-100 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5 sm:p-8"
              >
                {/* Large Number */}
                <div className="absolute -right-3 -top-8 text-[120px] font-black leading-none text-white transition-colors duration-500 group-hover:text-teal-50">
                  ★
                </div>

                <div className="relative z-10 flex gap-5">

                  {/* Icon */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
                    <Icon className="text-2xl" />
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.15em] text-teal-600">
                      Academic Achievement
                    </span>

                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                      {award.position}
                    </h3>

                    <p className="mt-1 font-semibold text-slate-700">
                      {award.title}
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      {award.event}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= CONFERENCES ================= */}
        <div className="mt-16">

          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <FiMic className="text-lg" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-600">
                Professional Development
              </p>

              <h3 className="text-xl font-bold text-slate-900">
                Conferences & Workshops
              </h3>
            </div>
          </div>

          {/* Conference List */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">

            {conferences.map((conference, index) => (
              <div
                key={`${conference.year}-${conference.title}`}
                className={`group flex flex-col gap-5 p-6 transition duration-300 hover:bg-teal-50/30 sm:flex-row sm:items-center sm:p-7 ${
                  index !== conferences.length - 1
                    ? "border-b border-slate-100"
                    : ""
                }`}
              >

                {/* Year */}
                <div className="flex shrink-0 items-center gap-3 sm:w-24 sm:block">
                  <span className="text-2xl font-bold text-teal-600">
                    {conference.year}
                  </span>

                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:mt-2 sm:block sm:w-fit">
                    {conference.type}
                  </span>
                </div>

                {/* Title */}
                <div className="flex-1">
                  <h4 className="text-base font-bold text-slate-900 transition-colors group-hover:text-teal-700 sm:text-lg">
                    {conference.title}
                  </h4>

                  <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <FiMapPin className="text-teal-600" />
                    {conference.location}
                  </div>
                </div>

                {/* Arrow */}
                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition duration-300 group-hover:border-teal-200 group-hover:bg-teal-600 group-hover:text-white sm:flex">
                  <FiArrowUpRight />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="mt-10 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
          <FiCalendar />
          Continuous academic learning & professional development
        </div>

      </div>
    </section>
  );
}

export default AwardsConferences;