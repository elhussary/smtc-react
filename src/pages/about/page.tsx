const About: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-4">
                Our History
              </h2>
              <h1 className="text-4xl font-bold text-slate-900 mb-6">
                25 Years of Precision Manufacturing
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Swiss Master Technology Center (SMTC) was founded on the
                principles of Swiss engineering excellence. Our journey began
                with a single vision: to provide industries worldwide with the
                highest level of machining accuracy and reliability.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Today, we operate a world-class facility equipped with the
                latest CNC technologies, serving long-term partners in Europe,
                the GCC, and beyond.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-8 border border-slate-100 shadow-sm text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">25+</div>
                <div className="text-sm text-slate-500 font-bold uppercase">
                  Years Exp
                </div>
              </div>
              <div className="bg-white p-8 border border-slate-100 shadow-sm text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">10M+</div>
                <div className="text-sm text-slate-500 font-bold uppercase">
                  Parts/Year
                </div>
              </div>
              <div className="bg-white p-8 border border-slate-100 shadow-sm text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">50+</div>
                <div className="text-sm text-slate-500 font-bold uppercase">
                  CNC Units
                </div>
              </div>
              <div className="bg-white p-8 border border-slate-100 shadow-sm text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">
                  0.005mm
                </div>
                <div className="text-sm text-slate-500 font-bold uppercase">
                  Precision
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Our Mission
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Supporting our partners in achieving the highest reliable
                quality through precision manufacturing. We don't just supply
                parts; we provide manufacturing solutions that empower
                innovation across engineering industries.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Our Vision
              </h3>
              <p className="text-slate-600 leading-relaxed">
                To be the most trusted global Swiss-type CNC manufacturing
                partner, recognized for our engineering-driven approach and
                commitment to continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
