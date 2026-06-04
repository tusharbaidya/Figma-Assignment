const teamPhotos = [
  {
    src: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=200&h=200&fit=crop&crop=face",
    className: "w-20 h-20 md:w-24 md:h-24 absolute left-0 bottom-8",
  },
  {
    src: "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=200&h=200&fit=crop&crop=face",
    className: "w-24 h-24 md:w-32 md:h-32 absolute left-14 bottom-0",
  },
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    className: "w-28 h-28 md:w-36 md:h-36 absolute left-[22%] top-2",
  },
  {
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    className: "w-24 h-24 md:w-28 md:h-28 absolute left-[38%] bottom-2",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    className: "w-20 h-20 md:w-24 md:h-24 absolute left-[52%] top-0",
  },
  {
    src: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200&h=200&fit=crop&crop=face",
    className: "w-24 h-24 md:w-28 md:h-28 absolute right-[28%] bottom-0",
  },
  {
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face",
    className: "w-28 h-28 md:w-32 md:h-32 absolute right-10 top-4",
  },
  {
    src: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=200&h=200&fit=crop&crop=face",
    className: "w-24 h-24 md:w-28 md:h-28 absolute right-0 bottom-4",
  },
];

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pt-12 pb-4 md:pt-16 bg-white">
      {/* Decorative top-right shape */}
      <div className="hidden md:block absolute top-16 right-16 z-0">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-4 border-purple-600 rotate-12" />
          <div className="absolute inset-4 bg-purple-600 rotate-12" />
        </div>
      </div>

      {/* Decorative wavy left shape */}
      <div className="hidden md:block absolute left-2 top-[30%] z-0 pointer-events-none">
        <svg width="60" height="160" viewBox="0 0 60 160">
          <path
            d="M50 10 Q5 50 50 90 Q5 130 50 160"
            stroke="#f87171"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Headline */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1 className="font-display text-[2.6rem] sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight text-black">
          The{" "}
          <span className="relative inline-block">
            thinkers
            <span className="absolute bottom-1 left-0 w-full h-3 bg-yellow-300 -z-10" />
          </span>{" "}
          and <br className="hidden sm:block" />
          doers were{" "}
          <span className="bg-pink-200 rounded-full px-4 inline-block">
            changing
          </span>
          <br />
          the{" "}
          <span className="bg-green-100 rounded-full px-4 inline-block">
            status
          </span>{" "}
          Quo with
        </h1>

        <p className="mt-6 text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          We are a team of strategists, designers communicators, researchers.
          Together, we believe that progress only happens when you refuse to
          play things safe.
        </p>
      </div>

      {/* Team photos row */}
      <div className="relative z-10 mt-10 h-44 md:h-56 max-w-5xl mx-auto">
        {teamPhotos.map((p, i) => (
          <div
            key={i}
            className={`${p.className} rounded-full overflow-hidden border-4 border-white shadow-lg transition-transform duration-300 hover:scale-105`}
          >
            <img
              src={p.src}
              alt={`team-${i}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
