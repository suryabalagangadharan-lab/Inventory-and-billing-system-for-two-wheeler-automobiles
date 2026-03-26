import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function InvoiceView() {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchInvoice = async () => {
      const res = await api.get(`/invoices/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInvoice(res.data.invoice);
    };

    fetchInvoice();
  }, [id]);

  if (!invoice) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-white text-black p-6">

      <div className="max-w-md mx-auto border p-5">

        <h1 className="text-xl font-bold text-center">
          BIKE SHOP
        </h1>

        <p className="text-center text-sm">
          Invoice #{invoice.invoiceNumber}
        </p>

        <hr className="my-3" />

        <div className="text-sm">
          <p>Name: {invoice.customerName}</p>
          <p>Phone: {invoice.customerPhone}</p>
          <p>Date: {new Date(invoice.createdAt).toLocaleString()}</p>
        </div>

        <hr className="my-3" />

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th>Item</th>
              <th>Qty</th>
              <th>Amt</th>
            </tr>
          </thead>

          <tbody>
            {invoice.items.map((item) => (
              <tr key={item.id}>
                <td>{item.product.name}</td>
                <td>{item.quantity}</td>
                <td>₹ {item.subtotal}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr className="my-3" />

        <div className="text-right font-semibold">
          Total: ₹ {invoice.totalAmount}
        </div>

        <button
          onClick={() => window.print()}
          className="mt-4 w-full bg-black text-white p-2"
        >
          Print
        </button>

      </div>
    </div>
  );
}