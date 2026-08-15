import React from "react";
import {
  FiPhone,
  FiMail,
  FiArrowUpRight,
  FiChevronUp,
} from "react-icons/fi";

function Footer() {
  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Expertise", link: "#expertise" },
    { name: "Procedures", link: "#procedures" },
    { name: "Research", link: "#research" },
    { name: "Contact", link: "#contact" },
  ];

  const expertiseLinks = [
    "Gastrointestinal Disorders",
    "Liver & Cirrhosis",
    "Inflammatory Bowel Disease",
    "Pancreatobiliary Disorders",
    "Advanced Endoscopy",
  ];

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">

      {/* Top Gradient Line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-teal-500 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ================= MAIN FOOTER ================= */}
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_0.7fr_1fr_1fr] lg:gap-12">

          {/* ================= BRAND ================= */}
          <div>

            {/* Logo / Name */}
            <a
              href="#home"
              className="inline-block"
            >
              <p className="text-2xl font-bold tracking-tight">
                Dr. Arpana
                <span className="text-teal-400"> Pandey</span>
              </p>

              <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                Consultant Gastroenterologist
              </p>
            </a>

            {/* Description */}
            <p className="mt-6 max-w-sm text-sm leading-6 text-slate-400">
              Compassionate, evidence-based gastroenterology care focused on
              gastrointestinal, liver, pancreatic and hepatobiliary disorders.
            </p>

            {/* Qualification */}
            <div className="mt-6 border-l-2 border-teal-500 pl-4">
              <p className="text-sm font-semibold text-white">
                MD Medicine, DM Gastroenterology
              </p>

              <p className="mt-1 text-xs text-slate-500">
                AIIMS Bhubaneswar
              </p>
            </div>

          </div>

          {/* ================= QUICK LINKS ================= */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="group inline-flex items-center gap-2 text-sm text-slate-500 transition duration-300 hover:text-teal-400"
                  >
                    <span className="h-px w-0 bg-teal-400 transition-all duration-300 group-hover:w-3" />

                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= EXPERTISE ================= */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Expertise
            </h3>

            <ul className="mt-6 space-y-3">
              {expertiseLinks.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-5 text-slate-500"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ================= CONTACT ================= */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Get In Touch
            </h3>

            <p className="mt-6 text-sm leading-6 text-slate-500">
              For consultation and appointment enquiries, please get in touch
              using the contact details below.
            </p>

            {/* Phone */}
            <a
              href="tel:6378428488"
              className="group mt-5 flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400 transition group-hover:bg-teal-400 group-hover:text-slate-950">
                <FiPhone />
              </span>

              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-600">
                  Phone
                </p>

                <p className="mt-0.5 text-sm font-semibold text-slate-300 group-hover:text-teal-400">
                  6378428488
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:arpanapandey111993@gmail.com"
              className="group mt-4 flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-400 transition group-hover:bg-teal-400 group-hover:text-slate-950">
                <FiMail />
              </span>

              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-slate-600">
                  Email
                </p>

                <p className="mt-0.5 break-all text-sm font-semibold text-slate-300 group-hover:text-teal-400">
                  arpanapandey111993@gmail.com
                </p>
              </div>
            </a>

            {/* Appointment */}
            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-teal-500 px-5 py-2.5 text-xs font-bold text-slate-950 transition duration-300 hover:bg-teal-400"
            >
              Book Consultation

              <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">

          {/* Copyright */}
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Dr. Arpana Pandey. All rights reserved.
          </p>

          {/* Back To Top */}
          <a
            href="#home"
            className="group flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-teal-400"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition group-hover:border-teal-400/30 group-hover:bg-teal-400/10">
              <FiChevronUp />
            </span>
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;