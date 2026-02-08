import React from "react";
import { INDUSTRIES } from "@/constants/constants";

const Industries: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-slate-900 mb-6">
              Industries We Serve
            </h1>
            <p className="text-xl text-slate-600 font-light leading-relaxed">
              Precision components tailored for specific technical requirements
              across global engineering sectors. We focus on high-volume
              production with extreme repeatability.
            </p>
          </div>
        </div>
      </section>

      {/* Industry List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-24">
            {INDUSTRIES.map((ind, idx) => (
              <div
                key={ind.id}
                className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="relative aspect-video overflow-hidden rounded-sm shadow-2xl">
                    <img
                      src={ind.image}
                      alt={ind.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
                    <span className="w-12 h-[2px] bg-red-600 mr-4"></span>
                    {ind.title}
                  </h2>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    {ind.description} We specialize in components that require
                    tight tolerances and complex geometries, ensuring
                    reliability in even the most critical applications.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {ind.technicalDetails.map((detail, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <svg
                          className="w-5 h-5 text-red-600 mt-1 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-slate-700 font-medium">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
