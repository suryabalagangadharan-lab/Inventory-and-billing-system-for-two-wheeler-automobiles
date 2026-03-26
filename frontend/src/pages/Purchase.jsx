import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import api from "../services/api";

export default function Purchase() {
  const [products, setProducts] = useState([]);
  const [purchases, setPurchases] = useState([]);

  const [form, setForm] = useState({
    productId: "",
    quantity: "",
    purchasePrice: "",
    supplierName: "",
    billNumber: "",
    purchaseDate: "",
  });

  const token = localStorage.getItem("token");

  // fetch products
  useEffect(() => {
    const fetchData = async () => {
      const res = await api.get("/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data.products);
    };

    fetchData();
  }, []);

  // fetch purchases (optional)
  const fetchPurchases = async () => {
    try {
      const res = await api.get("/purchases", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPurchases(res.data.purchases || []);
    } catch {
      // ignore if route not created
    }
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        quantity: parseInt(form.quantity),
        purchasePrice: parseFloat(form.purchasePrice),
        purchaseDate: form.purchaseDate || new Date().toISOString(),
      };

      await api.post("/purchases", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Purchase added");

      setForm({
        productId: "",
        quantity: "",
        purchasePrice: "",
        supplierName: "",
        billNumber: "",
        purchaseDate: "",
      });

      fetchPurchases();

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="flex bg-[#0f0f0f] text-white min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#151515] p-5 border border-gray-800 space-y-4"
          >
            <h2 className="text-lg font-semibold">Add Purchase</h2>

            <select
              name="productId"
              value={form.productId}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            >
              <option value="">Select Product</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={form.quantity}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              type="number"
              name="purchasePrice"
              placeholder="Purchase Price"
              value={form.purchasePrice}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              name="supplierName"
              placeholder="Supplier"
              value={form.supplierName}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              name="billNumber"
              placeholder="Bill Number"
              value={form.billNumber}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              type="date"
              name="purchaseDate"
              value={form.purchaseDate}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <button className="w-full bg-orange-600 p-2 hover:bg-orange-700">
              Add Purchase
            </button>
          </form>

          {/* PURCHASE LIST */}
          <div className="lg:col-span-2 bg-[#151515] p-5 border border-gray-800">
            <h2 className="mb-4">Recent Purchases</h2>

            <table className="w-full text-sm">
              <thead className="border-b border-gray-700 text-gray-400">
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Supplier</th>
                </tr>
              </thead>

              <tbody>
                {purchases.map((p, i) => (
                  <tr key={i} className="border-b border-gray-800">
                    <td>{p.product?.name}</td>
                    <td>{p.quantity}</td>
                    <td>₹ {p.purchasePrice}</td>
                    <td>{p.supplierName}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>

        </div>
      </div>
    </div>
  );
}   