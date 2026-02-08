import React, { useState } from "react";
import { QuoteFormState } from "@/types/types";

const Quote: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormState>({
    fullName: "",
    email: "",
    company: "",
    industry: "medical",
    material: "",
    quantity: "",
    tolerances: "",
    message: "",
    files: [],
  });

  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({ ...prev, files: Array.from(e.target.files!) }));
    }
  };

  const fetchAiAdvice = async () => {
    if (!formData.material || !formData.tolerances) {
      alert(
        "Please specify material and tolerance requirements for technical advice.",
      );
      return;
    }
    setLoadingAdvice(true);
    const prompt = `A user is requesting a quote for a part made of ${formData.material} with tolerances of ${formData.tolerances}. Industry is ${formData.industry}. Provide a brief engineering advisory note about machining feasibility for Swiss-type CNC.`;
    const advice = "";
    setAiAdvice(advice || null);
    setLoadingAdvice(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting RFQ:", formData);
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-32 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Request Received
        </h1>
        <p className="text-xl text-slate-600 mb-10">
          Thank you for choosing SMTC. Our engineering team will review your
          drawings and specifications. You will receive a technical feasibility
          response within 24-48 business hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-red-600 font-bold hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-white shadow-2xl rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="bg-slate-900 text-white p-12">
            <h2 className="text-3xl font-bold mb-8">Request a Quotation</h2>
            <p className="text-slate-400 mb-12">
              Our engineering team provides comprehensive feedback on your
              designs. Please provide as much technical detail as possible.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-bold">Drawing Upload</h4>
                  <p className="text-xs text-slate-500">
                    Supported: PDF, STEP, DXF
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-bold">Technical Review</h4>
                  <p className="text-xs text-slate-500">
                    Feasibility & Tolerance Check
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-bold">Confidentiality</h4>
                  <p className="text-xs text-slate-500">
                    All data protected by strict NDAs
                  </p>
                </div>
              </div>
            </div>

            {aiAdvice && (
              <div className="mt-12 p-6 bg-slate-800 rounded-sm border-l-4 border-red-600">
                <h4 className="text-xs font-bold text-red-500 uppercase mb-2">
                  AI Technical Insights
                </h4>
                <p className="text-xs leading-relaxed text-slate-300 italic">
                  "{aiAdvice}"
                </p>
              </div>
            )}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-red-600 outline-none py-2 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                    Company Email
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-red-600 outline-none py-2 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                    Company Name
                  </label>
                  <input
                    required
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-red-600 outline-none py-2 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                    Target Industry
                  </label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-red-600 outline-none py-2 bg-transparent"
                  >
                    <option value="medical">Medical Devices</option>
                    <option value="aerospace">Aerospace</option>
                    <option value="automotive">Automotive</option>
                    <option value="oil-gas">Oil & Gas</option>
                    <option value="electronics">Electronics</option>
                    <option value="micro">Micro-Mechanical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                    Material
                  </label>
                  <input
                    placeholder="e.g. Titanium Gr5, SS 316L"
                    required
                    type="text"
                    name="material"
                    value={formData.material}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-red-600 outline-none py-2 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                    Tolerance Requirements
                  </label>
                  <input
                    placeholder="e.g. ±0.005mm"
                    required
                    type="text"
                    name="tolerances"
                    value={formData.tolerances}
                    onChange={handleInputChange}
                    className="w-full border-b-2 border-slate-200 focus:border-red-600 outline-none py-2 transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={fetchAiAdvice}
                  disabled={loadingAdvice}
                  className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center border border-red-600/20 px-3 py-1.5 rounded-sm"
                >
                  {loadingAdvice ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-4 w-4 text-red-600"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Analyzing Requirements...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      Get AI Manufacturing Advice
                    </>
                  )}
                </button>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                  Upload Technical Drawings
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md hover:border-red-500 transition-colors">
                  <div className="space-y-1 text-center">
                    <svg
                      className="mx-auto h-12 w-12 text-slate-400"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                    >
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex text-sm text-slate-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-red-600 hover:text-red-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-red-500"
                      >
                        <span>Upload files</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                          multiple
                          onChange={handleFileChange}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-slate-500">
                      PDF, STEP, DXF up to 50MB
                    </p>
                    {formData.files.length > 0 && (
                      <div className="mt-2 text-xs font-bold text-green-600">
                        {formData.files.length} file(s) selected
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 text-white py-5 rounded-sm font-bold text-lg hover:bg-red-700 transition-all shadow-xl"
              >
                Submit Request for Quotation
              </button>

              <p className="text-center text-xs text-slate-400">
                By submitting, you agree to our confidentiality statement and
                privacy policy. Data transmission is encrypted via 256-bit SSL.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;
