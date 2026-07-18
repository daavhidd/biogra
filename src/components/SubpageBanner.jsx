import React from "react";
import banner from "../assets/images/banner.jpg";
const SubpageBanner = ({ title, meta = [], description, breadcrumb }) => {
  return (
    <div className="w-full relative overflow-hidden bg-[#0F1728]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${banner})` }}
      />

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#C4A35A] via-[#D4BA82] to-[#C4A35A]" />

      <div
        className="absolute right-0 top-0 h-full w-64 opacity-5"
        style={{
          background:
            "repeating-linear-gradient(-55deg, #fff 0, #fff 1px, transparent 0, transparent 18px)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-4 md:py-8">

        <span
          className="inline-block text-[10px] font-bold tracking-[0.22em] uppercase text-[#C4A35A] border border-[#C4A35A]/40 rounded-full px-3 py-1 mb-4"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          ABSU Journals
        </span>

        {title && (
          <h1
            className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-4 max-w-3xl"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            {title}
          </h1>
        )}

        <div className="flex items-center gap-2 mb-4">
          <span className="inline-block w-8 h-0.5 bg-[#C4A35A]" />
          <span className="inline-block w-3 h-0.5 bg-[#C4A35A]/40" />
        </div>

        {description && (
          <p
            className="text-white/65 text-sm md:text-base leading-relaxed max-w-2xl mb-5"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {description}
          </p>
        )}

        {meta.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-2">
            {meta.map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                {item.icon && (
                  <span className="text-[#C4A35A] text-xs">{item.icon}</span>
                )}
                <span
                  className="text-white/50 text-xs uppercase tracking-widest"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {item.label}:
                </span>
                <span
                  className="text-white/80 text-xs"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubpageBanner;