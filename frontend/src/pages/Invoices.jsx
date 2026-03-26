import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import api from "../services/api";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const res = await api.get("/invoices", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setInvoices(res.data.invoices);

      } catch (err) {
        console.log(err);
      }
    };

    fetchInvoices();
  }, []);

  return (
    <div className="flex bg-[#0f0f0f] text-white min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6">

          <h2 className="text-xl mb-4">Invoice History</h2>

          <table className="w-full text-sm">
            <thead className="border-b border-gray-700 text-gray-400">
              <tr>
                <th>Invoice No</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id} className="border-b border-gray-800">

                  <td>{inv.invoiceNumber}</td>
                  <td>{inv.customerName}</td>
                  <td>₹ {inv.totalAmount}</td>
                  <td>
                    {new Date(inv.createdAt).toLocaleDateString()}
                  </td>

                  <td>
                    <button
                      onClick={() => navigate(`/invoice/${inv.id}`)}
                      className="text-orange-400"
                    >
                      View
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}