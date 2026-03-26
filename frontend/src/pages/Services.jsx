import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import api from "../services/api";

export default function Service() {
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    bikeNumber: "",
    bikeModel: "",
    problemNote: "",
    labourCharge: "",
  });

  const token = localStorage.getItem("token");

  // fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await api.get("/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data.products);
    };

    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addItem = () => {
    const product = products.find(p => p.id === selectedProduct);
    if (!product) return;

    setItems([
      ...items,
      {
        productId: product.id,
        name: product.name,
        price: product.sellingPrice,
        quantity: Number(quantity),
      }
    ]);

    setQuantity(1);
  };

  const removeItem = (index) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
  };

  const partsTotal = items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  const total = partsTotal + Number(form.labourCharge || 0);

  const handleSubmit = async () => {
    try {
      await api.post(
        "/services",
        {
          ...form,
          labourCharge: parseFloat(form.labourCharge),
          items: items.map(i => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Service created");

      setItems([]);
      setForm({
        customerName: "",
        phone: "",
        bikeNumber: "",
        bikeModel: "",
        problemNote: "",
        labourCharge: "",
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

        <div className="p-6 space-y-6">

          {/* CUSTOMER DETAILS */}
          <div className="bg-[#151515] p-5 border border-gray-800 grid grid-cols-2 gap-4">

            <input name="customerName" placeholder="Customer Name" value={form.customerName} onChange={handleChange} className="p-2 bg-black border border-gray-700" />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} className="p-2 bg-black border border-gray-700" />
            <input name="bikeNumber" placeholder="Bike Number" value={form.bikeNumber} onChange={handleChange} className="p-2 bg-black border border-gray-700" />
            <input name="bikeModel" placeholder="Bike Model" value={form.bikeModel} onChange={handleChange} className="p-2 bg-black border border-gray-700" />

            <textarea
              name="problemNote"
              placeholder="Problem"
              value={form.problemNote}
              onChange={handleChange}
              className="col-span-2 p-2 bg-black border border-gray-700"
            />

          </div>

          {/* PARTS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* ADD ITEM */}
            <div className="bg-[#151515] p-5 border border-gray-800 space-y-4">
              <h2>Add Parts</h2>

              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full p-2 bg-black border border-gray-700"
              >
                <option value="">Select Product</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} (₹{p.sellingPrice})
                  </option>
                ))}
              </select>

              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full p-2 bg-black border border-gray-700"
              />

              <button
                onClick={addItem}
                className="w-full bg-orange-600 p-2"
              >
                Add
              </button>
            </div>

            {/* ITEMS TABLE */}
            <div className="lg:col-span-2 bg-[#151515] p-5 border border-gray-800">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-700 text-gray-400">
                  <tr>
                    <th>Name</th>
                    <th>Qty</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>₹ {item.price * item.quantity}</td>
                      <td>
                        <button onClick={() => removeItem(i)} className="text-red-400">
                          X
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* TOTAL */}
              <div className="mt-4 space-y-2">

                <input
                  name="labourCharge"
                  placeholder="Labour Charge"
                  value={form.labourCharge}
                  onChange={handleChange}
                  className="p-2 bg-black border border-gray-700"
                />

                <div className="text-xl">
                  Total: ₹ {total}
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-green-600 p-3 mt-2"
                >
                  Create Service
                </button>

              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}