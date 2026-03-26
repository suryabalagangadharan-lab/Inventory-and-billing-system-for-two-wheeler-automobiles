import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import api from "../services/api";

export default function Reports() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [data, setData] = useState(null);

  const token = localStorage.getItem("token");

  const fetchReport = async () => {
    if (!from || !to) {
      alert("Select date range");
      return;
    }

    try {
      const res = await api.get(
        `/reports/range?from=${from}&to=${to}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setData(res.data.data);

    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <div className="flex bg-[#0f0f0f] text-white min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6 space-y-6">

          {/* FILTER */}
          <div className="bg-[#151515] p-5 border border-gray-800 flex gap-4 items-end">

            <div>
              <label className="text-sm text-gray-400">From</label>
              <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="block p-2 bg-black border border-gray-700"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">To</label>
              <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="block p-2 bg-black border border-gray-700"
              />
            </div>

            <button
              onClick={fetchReport}
              className="bg-orange-600 px-4 py-2 hover:bg-orange-700"
            >
              Get Report
            </button>

          </div>

          {/* RESULT */}
          {data && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="bg-[#151515] p-5 border border-gray-800">
                <h3 className="text-gray-400">Total Sales</h3>
                <p className="text-2xl mt-2">
                  ₹ {data._sum.totalAmount || 0}
                </p>
              </div>

              <div className="bg-[#151515] p-5 border border-gray-800">
                <h3 className="text-gray-400">Total Orders</h3>
                <p className="text-2xl mt-2">
                  {data._count.id || 0}
                </p>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}