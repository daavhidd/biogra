import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Endpoint from "../utilities/endpoints";
import { profile } from "../data/profile";
import { encodeId } from "../utilities/idUtils";
import {
  HiOutlineArrowRight,
  HiOutlineArrowDownTray,
  HiOutlineEnvelope,
  HiOutlineMapPin,
} from "react-icons/hi2";
import { FaTrophy } from "react-icons/fa";

const serif = { fontFamily: "'Georgia', 'Times New Roman', serif" };

/* Parse a leading year like "2015 — Joined X" → { year: "2015", text: "Joined X" } */
const splitYear = (title = "") => {
  const match = title.match(/^\s*(\d{4})\s*[—–-]?\s*(.*)$/);
  if (match) return { year: match[1], text: match[2] || title };
  return { year: null, text: title };
};

/* ── Section heading ─────────────────────────────────────────────────────── */
const SectionHeading = ({ heading, subheading }) => (
  <div className="mb-10">
    <div className="flex items-center gap-3 mb-1">
      <span className="inline-block w-1 h-8 bg-[#C4A35A] rounded-full" />
      <h2
        className="text-3xl md:text-4xl font-bold text-[#1C2B46] tracking-tight"
        style={serif}
      >
        {heading}
      </h2>
    </div>
    {subheading && (
      <p
        className="text-gray-500 mt-1 text-base ml-4 pl-3"
        style={{ ...serif, fontStyle: "italic" }}
      >
        {subheading}
      </p>
    )}
  </div>
);

/* ── Empty / loading hint for backend sections ───────────────────────────── */
const SectionState = ({ loading, empty, journalName }) => {
  if (loading)
    return (
      <div className="flex items-center gap-2 text-gray-400 text-sm py-6" style={serif}>
        <span className="h-4 w-4 border-2 border-[#1C2B46] border-t-transparent rounded-full animate-spin" />
        Loading…
      </div>
    );
  if (empty)
    return (
      <p className="text-gray-400 text-sm py-6" style={{ ...serif, fontStyle: "italic" }}>
        Nothing here yet. Add entries under the “{journalName}” section in the
        dashboard and they’ll appear automatically.
      </p>
    );
  return null;
};

export default function Home() {
  const [entries, setEntries] = useState({}); // { journalName: article[] }
  const [loading, setLoading] = useState(true);

  // Find a journal record by its configured name (case-insensitive).
  const findJournal = (list, name) =>
    list.find((j) => (j.name || "").trim().toLowerCase() === name.toLowerCase());

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      try {
        const res = await Endpoint.fetchAllJournals();
        const list = res?.data || [];
        if (!active) return;

        // Fetch entries for each configured backend section in parallel.
        const configured = Object.values(profile.sections);
        const results = await Promise.all(
          configured.map(async (section) => {
            const journal = findJournal(list, section.journalName);
            if (!journal) return [section.journalName, []];
            try {
              const artRes = await Endpoint.getArticlesByJournalId(journal.id);
              return [section.journalName, artRes?.data || []];
            } catch {
              return [section.journalName, []];
            }
          })
        );
        if (!active) return;
        setEntries(Object.fromEntries(results));
      } catch (error) {
        console.error("Error loading portfolio content:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const timelineCfg = profile.sections.timeline;
  const achievementsCfg = profile.sections.achievements;
  const publicationsCfg = profile.sections.publications;

  // Prefer live backend entries; fall back to the sample data in profile.js so
  // the site always looks complete until the dashboard is populated.
  const backendTimeline = entries[timelineCfg.journalName] || [];
  const backendAchievements = entries[achievementsCfg.journalName] || [];
  const backendPublications = entries[publicationsCfg.journalName] || [];

  const timeline = backendTimeline.length ? backendTimeline : profile.sampleTimeline;
  const achievements = backendAchievements.length
    ? backendAchievements
    : profile.sampleAchievements;
  const publications = backendPublications.length
    ? backendPublications
    : profile.samplePublications;

  return (
    <div className="min-h-screen pt-16 bg-[#F5F3EE]" style={serif}>
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative w-full bg-[#1C2B46] text-white overflow-hidden">
        {/* Decorative swirl texture — very light, sits behind the content */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none select-none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="hero-swirl"
              width="150"
              height="150"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(8)"
            >
              <g fill="none" stroke="#C4A35A" strokeWidth="1.1">
                <path d="M38,38 a2.5,2.5 0 0 1 5,0 a5,5 0 0 1 -10,0 a7.5,7.5 0 0 1 15,0 a10,10 0 0 1 -20,0 a12.5,12.5 0 0 1 25,0" />
                <path d="M116,104 a2,2 0 0 1 4,0 a4,4 0 0 1 -8,0 a6,6 0 0 1 12,0 a8,8 0 0 1 -16,0 a10,10 0 0 1 20,0" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-swirl)" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 items-center">
          <div>
            <p className="text-[#C4A35A] font-bold tracking-[0.25em] text-xs uppercase mb-4">
              Biography
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold leading-tight mb-4"
              style={serif}
            >
              {profile.name}
            </h1>
            <p className="text-white/70 text-lg md:text-xl mb-6" style={serif}>
              {profile.title}
            </p>
            <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-xl mb-8" style={serif}>
              {profile.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 bg-[#C4A35A] hover:bg-[#A9863F] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Read the story <HiOutlineArrowRight />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="justify-self-center md:justify-self-end">
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl border-2 border-[#C4A35A]/50 translate-x-3 translate-y-3" />
              <img
                src={profile.photo}
                alt={profile.name}
                className="relative w-64 h-72 md:w-72 md:h-80 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FACTS STRIP ───────────────────────────────────────────────────── */}
      {profile.facts?.length > 0 && (
        <section className="w-full bg-[#142035]">
          <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {profile.facts.map((fact, i) => (
              <div key={i} className="text-center md:text-left">
                <p className="text-[#C4A35A] text-xs font-bold uppercase tracking-widest mb-1">
                  {fact.label}
                </p>
                <p className="text-white text-sm md:text-base font-semibold" style={serif}>
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── ABOUT ─────────────────────────────────────────────────────────── */}
      <section id="about" className="scroll-mt-20 w-full max-w-7xl px-6 py-16 mx-auto">
        <SectionHeading heading="About" subheading="The story so far" />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-start">
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-full max-w-xs h-72 object-cover rounded-xl border border-gray-200 shadow-sm"
          />
          <div className="space-y-5">
            {profile.about.map((para, i) => (
              <p
                key={i}
                className="text-gray-700 text-base md:text-lg leading-relaxed"
                style={serif}
              >
                {para}
              </p>
            ))}
            {profile.location && (
              <p className="flex items-center gap-2 text-gray-500 text-sm pt-2">
                <HiOutlineMapPin className="text-[#C4A35A]" /> {profile.location}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────────────────────────── */}
      <section id="timeline" className="scroll-mt-20 w-full bg-white border-y border-gray-100">
        <div className="max-w-7xl px-6 py-16 mx-auto">
          <SectionHeading heading={timelineCfg.heading} subheading={timelineCfg.subheading} />
          <SectionState
            loading={loading && timeline.length === 0}
            empty={!loading && timeline.length === 0}
            journalName={timelineCfg.journalName}
          />
          {timeline.length > 0 && (
            <ol className="relative border-l-2 border-[#1C2B46]/15 ml-3 space-y-8">
              {timeline.map((item, i) => {
                const parsed = splitYear(item.title);
                const year = item.year ?? parsed.year;
                const text = item.year ? item.title : parsed.text;
                const desc = item.description ?? item.abstract;
                return (
                  <li key={item.id ?? i} className="ml-8">
                    <span className="absolute -left-[11px] flex items-center justify-center w-5 h-5 rounded-full bg-[#C4A35A] ring-4 ring-[#F5F3EE]" />
                    {year && (
                      <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#C4A35A] mb-1">
                        {year}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-[#1C2B46] leading-snug" style={serif}>
                      {text}
                    </h3>
                    {desc && (
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed mt-1 max-w-3xl" style={serif}>
                        {desc}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </section>

      {/* ── ACHIEVEMENTS ──────────────────────────────────────────────────── */}
      <section id="achievements" className="scroll-mt-20 w-full max-w-7xl px-6 py-16 mx-auto">
        <SectionHeading heading={achievementsCfg.heading} subheading={achievementsCfg.subheading} />
        <SectionState
          loading={loading && achievements.length === 0}
          empty={!loading && achievements.length === 0}
          journalName={achievementsCfg.journalName}
        />
        {achievements.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((item, i) => {
              const desc = item.description ?? item.abstract;
              return (
                <div
                  key={item.id ?? i}
                  className="bg-white rounded-xl border border-gray-200 hover:border-[#1C2B46]/30 hover:shadow-lg transition-all duration-300 p-6 flex flex-col"
                >
                  <div className="h-11 w-11 rounded-xl bg-[#C4A35A]/10 flex items-center justify-center mb-4">
                    <FaTrophy className="text-[#C4A35A] text-lg" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1C2B46] leading-snug mb-2" style={serif}>
                    {item.title}
                  </h3>
                  {desc && (
                    <p className="text-gray-600 text-sm leading-relaxed" style={serif}>
                      {desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── GALLERY ───────────────────────────────────────────────────────── */}
      {profile.gallery?.length > 0 && (
        <section id="gallery" className="scroll-mt-20 w-full bg-white border-y border-gray-100">
          <div className="max-w-7xl px-6 py-16 mx-auto">
            <SectionHeading heading="Gallery" subheading="Moments and milestones" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {profile.gallery.map((img, i) => (
                <figure
                  key={i}
                  className="group relative overflow-hidden rounded-xl border border-gray-200 aspect-[4/3]"
                >
                  <img
                    src={img.src}
                    alt={img.caption || `Gallery image ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {img.caption && (
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent text-white text-xs p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── PUBLICATIONS ──────────────────────────────────────────────────── */}
      <section id="publications" className="scroll-mt-20 w-full max-w-7xl px-6 py-16 mx-auto">
        <SectionHeading heading={publicationsCfg.heading} subheading={publicationsCfg.subheading} />
        <SectionState
          loading={loading && publications.length === 0}
          empty={!loading && publications.length === 0}
          journalName={publicationsCfg.journalName}
        />
        {publications.length > 0 && (
          <div className="space-y-4">
            {publications.map((item, i) => {
              const isBackend = item.id !== undefined && item.id !== null;
              const meta = [item.venue, item.year].filter(Boolean).join(" · ");
              return (
                <div
                  key={item.id ?? i}
                  className="bg-white rounded-xl border border-gray-200 hover:border-[#1C2B46]/30 hover:shadow-md transition-all p-6 flex flex-col md:flex-row md:items-center gap-4"
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#1C2B46] leading-snug" style={serif}>
                      {item.title}
                    </h3>
                    {item.authors && (
                      <p className="text-sm text-gray-500 mt-1">{item.authors}</p>
                    )}
                    {meta && (
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#C4A35A] mt-1.5">
                        {meta}
                      </p>
                    )}
                    {item.abstract && (
                      <p
                        className="text-gray-600 text-sm leading-relaxed mt-2"
                        style={{
                          ...serif,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {item.abstract}
                      </p>
                    )}
                  </div>
                  {isBackend ? (
                    <Link
                      to={`/article-detail/${encodeId(item.id)}`}
                      state={{ journalId: item.journalId }}
                      className="shrink-0 inline-flex items-center gap-2 bg-[#1C2B46] hover:bg-[#142035] text-white text-sm font-medium py-2.5 px-5 rounded-lg transition-colors"
                    >
                      <HiOutlineArrowDownTray /> View
                    </Link>
                  ) : item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center gap-2 border border-[#1C2B46]/30 text-[#1C2B46] hover:bg-[#1C2B46] hover:text-white text-sm font-medium py-2.5 px-5 rounded-lg transition-colors"
                    >
                      Read <HiOutlineArrowRight />
                    </a>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── CONTACT / FOOTER ──────────────────────────────────────────────── */}
      <footer id="contact" className="scroll-mt-20 w-full bg-[#1C2B46] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={serif}>
                Get in touch
              </h2>
              <p className="text-white/70 leading-relaxed max-w-md" style={serif}>
                For speaking engagements, collaborations, or press enquiries,
                reach out through any of the channels here.
              </p>
            </div>
            <div className="space-y-4">
              {profile.contact.email && (
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center gap-3 text-white/90 hover:text-[#C4A35A] transition-colors"
                >
                  <HiOutlineEnvelope className="text-[#C4A35A] text-xl shrink-0" />
                  {profile.contact.email}
                </a>
              )}
              {profile.contact.phone && (
                <p className="text-white/90">{profile.contact.phone}</p>
              )}
              {profile.contact.socials?.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {profile.contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block border border-white/25 hover:border-[#C4A35A] hover:text-[#C4A35A] text-sm py-2 px-4 rounded-lg transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/50 text-sm">
            <span>
              © {profile.name}. All rights reserved.
            </span>
            <Link to="/login" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
