import React from "react";
import {
  FiPhone,
  FiMail,
  FiCalendar,
  FiArrowUpRight,
  FiMessageCircle,
} from "react-icons/fi";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-3xl" />

      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ================= MAIN CTA ================= */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

          {/* Left Content */}
          <div>

            {/* Label */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-teal-400" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
                Appointment & Contact
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Take the First Step Towards
              <span className="block text-teal-400">
                Better Digestive Health.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Connect with Dr. Arpana Pandey for consultation and
              gastroenterology care tailored to your individual needs.
            </p>

            {/* Doctor */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Dr. Arpana Pandey
              </h3>

              <p className="mt-1 text-sm font-medium text-teal-300">
                Consultant Gastroenterologist
              </p>

              <p className="mt-1 text-sm text-slate-500">
                MD Medicine, DM Gastroenterology
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-3">

              {/* Call */}
              <a
                href="tel:6378428488"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-400"
              >
                <FiPhone />

                Call Now

                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

              {/* Appointment */}
              <a
                href="#appointment"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-teal-400/40 hover:bg-white/10"
              >
                <FiCalendar />

                Book Consultation

                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>

            </div>
          </div>

          {/* ================= CONTACT CARD ================= */}
          <div className="relative">

            {/* Glow */}
            <div className="absolute -inset-3 rounded-[2rem] bg-teal-500/5 blur-xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-9">

              {/* Card Header */}
              <div className="flex items-center gap-4 border-b border-white/10 pb-7">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/10 text-teal-400">
                  <FiMessageCircle className="text-2xl" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-400">
                    Get in Touch
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-white">
                    Contact Dr. Arpana
                  </h3>
                </div>

              </div>

              {/* Phone */}
              <a
                href="tel:6378428488"
                className="group mt-7 flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:border-teal-400/20 hover:bg-teal-400/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <FiPhone />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    Phone
                  </p>

                  <p className="mt-1 font-semibold text-white">
                    6378428488
                  </p>
                </div>

                <FiArrowUpRight className="ml-auto text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-400" />
              </a>

              {/* Email */}
              <a
                href="mailto:arpanapandey111993@gmail.com"
                className="group mt-3 flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:border-teal-400/20 hover:bg-teal-400/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400">
                  <FiMail />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    Email
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold text-white">
                    arpanapandey111993@gmail.com
                  </p>
                </div>

                <FiArrowUpRight className="ml-auto shrink-0 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-400" />
              </a>

              {/* Email Button */}
              <a
                href="mailto:arpanapandey111993@gmail.com"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-teal-400/20 bg-teal-400/10 px-5 py-3 text-sm font-semibold text-teal-300 transition duration-300 hover:bg-teal-400 hover:text-slate-950"
              >
                <FiMail />
                Send an Email
              </a>

              {/* Disclaimer */}
              <p className="mt-6 text-center text-[11px] leading-5 text-slate-600">
                Clinic location and consultation timings will be updated
                once officially confirmed.
              </p>

            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-16 border-t border-white/10 pt-7 text-center">
          <p className="text-xs text-slate-600">
            For appointments and consultation enquiries, please use the
            contact details provided above.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Contact;