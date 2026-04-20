export default function ImageGrid() {
  const images = [
    {
      src: "/trend_analysis.png",
      title: "National Outline & Trend Analysis",
      description: "Shows Reading Avg, Arithmetic Avg, and Learning Index progression (2021-2026)."
    },
    {
      src: "/learning_gap.png",
      title: "Distribution of Learning Gaps",
      description: "Distribution of Std 5 vs Std 3 gaps for reading and arithmetic."
    },
    {
      src: "/state_comparison.png",
      title: "State Learning Index Comparison",
      description: "Highlights the top 10 vs bottom 10 states based on overall learning index."
    },
    {
      src: "/inequality_analysis.png",
      title: "School Type Inequality",
      description: "Correlation between government school percentage and learning index."
    }
  ];

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold text-[#1e3a5f] mb-4">Strategic Overview Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-semibold text-slate-800">{img.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{img.description}</p>
            </div>
            <div className="relative p-2 bg-slate-50 flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={img.src} 
                alt={img.title}
                className="max-w-full h-auto rounded border border-slate-200 shadow-sm"
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
