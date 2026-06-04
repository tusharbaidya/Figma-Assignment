const services = [
  {
    label: "Office of multiple interest content",
    title: "Collaborative & partnership",
  },
  {
    label: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
  },
  {
    label: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
  },
];

function Services() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-16 bg-white relative overflow-hidden">
      {/* Wavy red line top-right */}
      <div className="absolute top-0 right-0 w-48 md:w-64 pointer-events-none opacity-60">
        <svg viewBox="0 0 200 200" className="w-full">
          <path
            d="M200 0 Q160 50 200 100 Q160 150 200 200"
            stroke="#f87171"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-black text-black leading-tight">
          What we{" "}
          <span className="bg-green-100 rounded-full px-3 inline-block">can</span>
          <br />
          offer you!
        </h2>
        <div className="w-24 h-1 bg-yellow-300 mt-2 mb-10 rounded-full" />

        <div className="divide-y divide-gray-200">
          {services.map((s, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center justify-between py-7 gap-3 group cursor-pointer"
            >
              <p className="text-gray-400 text-xs sm:text-sm w-full sm:w-44 md:w-52 shrink-0 leading-snug">
                {s.label}
              </p>
              <h3 className="font-display text-xl md:text-3xl lg:text-4xl font-black text-black flex-1 group-hover:translate-x-2 transition-transform duration-300">
                {s.title}
              </h3>
              <span className="text-xl md:text-2xl group-hover:translate-x-2 transition-transform duration-300 shrink-0">
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
