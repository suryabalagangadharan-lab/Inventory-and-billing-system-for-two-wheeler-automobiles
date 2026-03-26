export default function KPICard({ title, value, accent }) {
  return (
    <div className="relative p-5 bg-[#151515] border border-gray-800 overflow-hidden">

      {/* glow accent */}
      <div
        className={`absolute inset-0 opacity-10 blur-xl`}
        style={{ background: accent }}
      />

      <h4 className="text-gray-400 text-sm">{title}</h4>

      <p className="text-2xl font-semibold mt-2">{value}</p>
    </div>
  );
}