import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import KPICard from "../components/dashboard/KPICard";
import api from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState({
    daily: 0,
    monthly: 0,
    count: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await api.get("/reports/daily", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setData({
          daily: res.data.data._sum.totalAmount || 0,
          count: res.data.data._count.id || 0,
        });

        const month = await api.get("/reports/monthly", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setData((prev) => ({
          ...prev,
          monthly: month.data.data._sum.totalAmount || 0,
        }));

      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex bg-[#0f0f0f] text-white min-h-screen">

      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6 space-y-6">

          {/* KPI GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <KPICard
              title="Today's Sales"
              value={`₹ ${data.daily}`}
              accent="linear-gradient(90deg, #f97316, #ef4444)"
            />

            <KPICard
              title="Monthly Sales"
              value={`₹ ${data.monthly}`}
              accent="linear-gradient(90deg, #22c55e, #16a34a)"
            />

            <KPICard
              title="Total Orders Today"
              value={data.count}
              accent="linear-gradient(90deg, #3b82f6, #6366f1)"
            />

          </div>

        </div>
      </div>
    </div>
  );
}