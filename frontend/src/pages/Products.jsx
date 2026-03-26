import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import api from "../services/api";

export default function Products() {
  const [form, setForm] = useState({
    name: "",
    partNumber: "",
    category: "",
    bikeModel: "",
    brandId: "", // ✅ NEW
    purchasePrice: "",
    sellingPrice: "",
    stockQty: "",
    gstPercent: "",
  });

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]); // ✅ NEW

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 FETCH PRODUCTS + BRANDS
  useEffect(() => {
    const fetchData = async () => {
      const productRes = await api.get("/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(productRes.data.products);

      const brandRes = await api.get("/brands", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBrands(brandRes.data.brands);
    };

    fetchData();
  }, []);

  const fetchProducts = async () => {
    const res = await api.get("/products", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(res.data.products);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        purchasePrice: parseFloat(form.purchasePrice),
        sellingPrice: parseFloat(form.sellingPrice),
        stockQty: parseInt(form.stockQty),
        gstPercent: parseFloat(form.gstPercent),
      };

      await api.post("/products", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchProducts();

      setForm({
        name: "",
        partNumber: "",
        category: "",
        bikeModel: "",
        brandId: "",
        purchasePrice: "",
        sellingPrice: "",
        stockQty: "",
        gstPercent: "",
      });

    } catch (err) {
      alert(err.response?.data?.message);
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
            className="bg-[#151515] p-5 border border-gray-800 space-y-3"
          >
            <h2 className="text-lg font-semibold">Add Product</h2>

            <input
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              name="partNumber"
              placeholder="Part Number"
              value={form.partNumber}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            {/* 🔥 BRAND DROPDOWN */}
            <select
              name="brandId"
              value={form.brandId}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            >
              <option value="">Select Brand</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <input
              name="bikeModel"
              placeholder="Bike Model"
              value={form.bikeModel}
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
              type="number"
              name="sellingPrice"
              placeholder="Selling Price"
              value={form.sellingPrice}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              type="number"
              name="stockQty"
              placeholder="Stock Quantity"
              value={form.stockQty}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <input
              type="number"
              name="gstPercent"
              placeholder="GST %"
              value={form.gstPercent}
              onChange={handleChange}
              className="w-full p-2 bg-black border border-gray-700"
            />

            <button className="w-full bg-orange-600 p-2 hover:bg-orange-700">
              Add Product
            </button>
          </form>

          {/* TABLE */}
          <div className="lg:col-span-2 bg-[#151515] border border-gray-800 p-5 overflow-auto">
            <h2 className="text-lg mb-4">Products</h2>

            <table className="w-full text-sm">
              <thead className="text-gray-400 border-b border-gray-700">
                <tr>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Stock</th>
                  <th>Sell Price</th>
                  <th>Category</th>
                </tr>
              </thead>

              <tbody>
                {products.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-gray-800 hover:bg-[#1a1a1a]"
                  >
                    <td>{p.name}</td>
                    <td>{p.brand?.name}</td> {/* ✅ BRAND SHOW */}
                    <td>{p.stockQty}</td>
                    <td>₹ {p.sellingPrice}</td>
                    <td>{p.category}</td>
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