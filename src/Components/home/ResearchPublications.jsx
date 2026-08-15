import React from "react";
import {
  FiBookOpen,
  FiExternalLink,
  FiArrowUpRight,
} from "react-icons/fi";

function ResearchPublications() {
  const publications = [
    {
      number: "01",
      year: "2025",
      journal: "International Journal of Yoga",
      title:
        "Yoga as an Alternative to Biofeedback in Patients with Solitary Rectal Ulcer Syndrome: A Pilot Study",
      doi: "10.4103/ijoy.ijoy_152_25",
      link: "https://doi.org/10.4103/ijoy.ijoy_152_25",
    },
    {
      number: "02",
      year: "2025",
      journal: "Gastroenterology, Hepatology and Endoscopy Practice",
      title:
        "Oral Valganciclovir Monotherapy Versus Sequential Ganciclovir Regimen in Cytomegalovirus Colitis Among IBD Patients",
      details: "5(3): 107–110 • Jul–Sep 2025",
      doi: "10.4103/ghep.ghep_11_25",
      link: "https://doi.org/10.4103/ghep.ghep_11_25",
    },
    {
      number: "03",
      year: "2025",
      journal: "Pancreatology",
      title:
        "Comparative efficacy of paracetamol and tramadol for pain management in acute pancreatitis: A double-blinded randomized study",
      details: "2025;25(5):752–754",
    },
    {
      number: "04",
      year: "2024",
      journal: "Journal of Clinical and Experimental Hepatology",
      title:
        "Unmasking the Virus: Pre-Endoscopic Testing as a Vital Tool in the Fight Against Chronic Hepatitis",
      details: "Volume 14, 102306",
    },
    {
      number: "05",
      year: "2026",
      journal: "Pancreatology",
      title:
        "EUS-guided coil and cyanoacrylate glue embolisation as a rescue for endovascular inaccessible splenic artery pseudoaneurysms in chronic pancreatitis",
      details: "Published June 15, 2026",
    },
  ];

  return (
    <section
      id="research"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* ================= HEADER ================= */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-teal-600" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
              Research & Publications
            </span>

            <span className="h-px w-9 bg-teal-600" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Research & Academic
            <span className="block text-teal-600">
              Contributions
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Committed to clinical research, academic learning and
            evidence-based gastroenterology.
          </p>
        </div>

        {/* ================= PUBLICATIONS ================= */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          {publications.map((publication, index) => (
            <article
              key={publication.number}
              className={`group relative p-6 transition duration-300 hover:bg-teal-50/30 sm:p-8 lg:p-9 ${
                index !== publications.length - 1
                  ? "border-b border-slate-100"
                  : ""
              }`}
            >
              <div className="grid gap-6 lg:grid-cols-[90px_1fr_auto] lg:items-start">

                {/* ================= NUMBER ================= */}
                <div className="flex items-center gap-3 lg:block">
                  <span className="text-3xl font-bold text-slate-200 transition duration-300 group-hover:text-teal-200">
                    {publication.number}
                  </span>

                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700 lg:mt-3 lg:block lg:w-fit">
                    {publication.year}
                  </span>
                </div>

                {/* ================= CONTENT ================= */}
                <div>

                  {/* Journal */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-600">
                      <FiBookOpen />
                      {publication.journal}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 max-w-3xl text-lg font-bold leading-7 text-slate-900 transition duration-300 group-hover:text-teal-700 sm:text-xl">
                    {publication.title}
                  </h3>

                  {/* Details */}
                  {publication.details && (
                    <p className="mt-3 text-sm text-slate-500">
                      {publication.details}
                    </p>
                  )}

                  {/* DOI */}
                  {publication.doi && (
                    <p className="mt-3 text-xs text-slate-400">
                      DOI:{" "}
                      <span className="font-medium text-slate-500">
                        {publication.doi}
                      </span>
                    </p>
                  )}
                </div>

                {/* ================= BUTTON ================= */}
                <div className="lg:pt-1">
                  {publication.link ? (
                    <a
                      href={publication.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition duration-300 hover:border-teal-200 hover:bg-teal-600 hover:text-white"
                    >
                      View Publication
                      <FiExternalLink />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-400">
                      Publication Details
                    </span>
                  )}
                </div>

              </div>

              {/* Hover Line */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-teal-500 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* ================= RESEARCH FOOTER ================= */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-teal-100 bg-teal-50/50 p-5 sm:flex-row sm:px-7">

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Academic & Clinical Research
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Research and publications in gastroenterology, hepatology,
              pancreatology and inflammatory bowel disease.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
          >
            Contact for Consultation
            <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>

      </div>
    </section>
  );
}

export default ResearchPublications;