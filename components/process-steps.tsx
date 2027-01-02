export default function ProcessSteps() {
  const steps = [
    {
      number: "1",
      title: "Consultation",
      description: "Discuss target CMMI level, domains, or ISO standard.",
      color: "border-red-400 text-red-500",
    },
    {
      number: "2",
      title: "Get Quotation",
      description: "Receive a tailored scope, timeline, and fee quote.",
      color: "border-blue-400 text-blue-500",
    },
    {
      number: "3",
      title: "Submit Docs",
      description: "Share existing processes and baseline records for review.",
      color: "border-blue-600 text-blue-600",
    },
    {
      number: "4",
      title: "Review & Appraisal",
      description: "Gap checks, mock reviews, and formal evaluation.",
      color: "border-green-500 text-green-500",
    },
    {
      number: "5",
      title: "Approval & Payment",
      description: "Finalize appraisal findings or audit closure terms.",
      color: "border-yellow-500 text-yellow-500",
    },
    {
      number: "6",
      title: "Get Rated / Certified",
      description: "Earn a 3-year CMMI rating or ISO certificate.",
      color: "border-blue-600 text-blue-600",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#033097] mb-6">CMMI &amp; certification process</h2>
          <p className="text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We have an expert team with more than 7+ years of experience supporting CMMI V3.0 appraisal readiness and
            ISO certification. Our straightforward process guides your company toward internationally recognized
            appraisals and management system certifications that add value to your business and clients.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center text-[#033097] mb-8">STEPS TO GET APPRAISED OR CERTIFIED</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div
                  className={`border-4 ${step.color} rounded-lg p-6 bg-white min-h-[120px] flex flex-col justify-center`}
                >
                  <div className={`text-6xl font-bold ${step.color} mb-2`}>{step.number}</div>
                  <h4 className="text-gray-800 font-semibold text-base leading-tight">{step.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mt-1.5">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Formal CMMI Benchmark Appraisals are conducted by independent ISACA-authorized Lead Appraisers, while ISO
          certificates are issued by independent certification bodies. MM Solutions guides you through readiness,
          documentation, and sustainment from start to finish.
        </p>
      </div>
    </section>
  )
}
