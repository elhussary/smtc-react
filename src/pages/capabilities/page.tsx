const Capabilities: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-6">Technical Capabilities</h1>
            <p className="text-xl text-slate-400 font-light">
              Utilizing high-end Swiss-type CNC technology to deliver unmatched
              precision for complex component manufacturing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Swiss-Type CNC Turning
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Our core strength lies in sliding headstock technology. This
                  allows us to machine long, slender parts without vibration,
                  maintaining micron-level precision that fixed-headstock
                  machines cannot achieve.
                </p>
                <ul className="mt-4 space-y-2 text-slate-700 font-medium">
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-3"></span>{" "}
                    Diameter Range: 0.5mm to 32mm
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-3"></span>{" "}
                    Tolerances down to ±0.005mm
                  </li>
                  <li className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full mr-3"></span>{" "}
                    Simultaneous back-working for finished parts
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Materials Expertise
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  We work with a wide variety of industrial materials,
                  optimizing machining parameters for each to ensure surface
                  finish and structural integrity.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Titanium",
                    "Stainless Steel 316/304",
                    "Inconel",
                    "Brass",
                    "PEEK",
                    "Advanced Ceramics",
                    "Aluminum Alloys",
                  ].map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium border border-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative aspect-square md:aspect-auto">
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&auto=format&fit=crop"
                alt="Factory floor"
                className="w-full h-full object-cover rounded-sm shadow-xl"
              />
            </div>
          </div>

          <div className="mt-24 bg-slate-50 p-12 border border-slate-100 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3 text-center">
              <div className="text-5xl font-bold text-red-600 mb-2">100%</div>
              <div className="text-slate-500 font-bold uppercase tracking-widest text-sm">
                Inspection Rate
              </div>
            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Quality Assurance & Metrology
              </h3>
              <p className="text-slate-600">
                Precision is nothing without verification. Our metrology lab is
                equipped with high-resolution vision systems, laser measurement,
                and tactile CMMs. Every batch undergoes rigorous statistical
                process control (SPC) to guarantee absolute consistency across
                millions of units.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Capabilities;
