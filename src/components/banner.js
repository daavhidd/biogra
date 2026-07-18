import React from "react";
import banner from "../assets/images/banner.jpg";
import book from "../assets/images/book.png";

const Banner = ({ title, subtitle, bannerContent }) => {
  return (
    <div
      className="h-[45vh] w-full bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${banner})` }}
    >
      {/* Dark overlay with slight blue tint for academic feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F1728]/85 via-[#142035]/70 to-[#0F1728]/80" />

      {/* Subtle diagonal texture lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <div className="flex flex-col md:flex-row items-center gap-8 w-full max-w-6xl">
          {/* Book icon */}
          <div className="flex-shrink-0 hidden md:block">
            <img
              className="w-28 h-auto opacity-90 drop-shadow-xl"
              src={book}
              alt="Academic Journal"
            />
          </div>

          {/* Text content */}
          <div className="flex-1">
            {/* Eyebrow label */}
            {subtitle && (
              <p
                className="text-[#C4A35A] text-xs font-semibold tracking-[0.25em] uppercase mb-3"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {subtitle}
              </p>
            )}

            {title && (
              <h1
                className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-5 leading-tight"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
              >
                {title}
              </h1>
            )}

            {/* Accent rule */}
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-10 h-0.5 bg-[#C4A35A]" />
              <span className="inline-block w-4 h-0.5 bg-[#C4A35A]/50" />
            </div>

            {bannerContent && (
              <p
                className="text-white/80 text-sm md:text-base leading-relaxed max-w-2xl"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {bannerContent}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;