import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import api from "../services/api";

export default function Billing() {
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);

  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState("");

  const [quantity, setQuantity] = useState(1);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CASH");

  const quantityRef = useRef(null);
  const searchRef = useRef(null);
  const wrapperRef = useRef(null);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // 🔹 Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await api.get("/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data.products);
    };

    fetchProducts();
  }, []);

  // 🔹 Filter products
  useEffect(() => {
    if (!search) {
      setFiltered([]);
      return;
    }

    const f = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );

    setFiltered(f);
    setHighlightIndex(0);
  }, [search, products]);

  // 🔹 Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setFiltered([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 🔹 Keyboard navigation
  const handleKeyDown = (e) => {
    if (!filtered.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) => (prev + 1) % filtered.length);
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev === 0 ? filtered.length - 1 : prev - 1
      );
    }

    if (e.key === "Enter") {
      e.preventDefault();
      const product = filtered[highlightIndex];

      if (product) {
        setSelectedProduct(product.id);
        setSearch(product.name);
        setFiltered([]);

        setTimeout(() => quantityRef.current?.focus(), 0);
      }
    }
  };

  // 🔹 Add item
  const addItem = () => {
    if (!selectedProduct || quantity <= 0) return;

    const product = products.find((p) => p.id === selectedProduct);
    if (!product) return;

    setItems((prev) => [
      ...prev,
      {
        productId: product.id,
        name: product.name,
        price: product.sellingPrice,
        quantity: Number(quantity),
      },
    ]);

    // reset
    setSearch("");
    setSelectedProduct("");
    setQuantity(1);
    setFiltered([]);

    setTimeout(() => searchRef.current?.focus(), 0);
  };

  // 🔹 Remove item
  const removeItem = (index) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
  };

  // 🔹 Total
  const total = items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  // 🔹 Submit invoice
  const handleSubmit = async () => {
    try {
      const res = await api.post(
        "/invoices",
        {
          customerName,
          customerPhone,
          paymentMethod,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      navigate(`/invoice/${res.data.invoice.id}`);

      setItems([]);
      setCustomerName("");
      setCustomerPhone("");
    } catch (err) {
      alert(err.response?.data?.message || "Error creating invoice");
    }
  };

  return (
    <div className="flex bg-[#0f0f0f] text-white min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT PANEL */}
          <div className="bg-[#151515] p-5 border border-gray-800 space-y-4">
            <h2 className="text-lg font-semibold">Add Items</h2>

            {/* 🔥 AUTOCOMPLETE */}
            <div ref={wrapperRef} className="relative">
              <input
                ref={searchRef}
                type="text"
                placeholder="Search product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => {
                  setTimeout(() => setFiltered([]), 150);
                }}
                className="w-full p-2 bg-black border border-gray-700 focus:border-orange-500 outline-none"
              />

              {filtered.length > 0 && (
                <div className="absolute z-50 w-full bg-black border border-gray-700 max-h-60 overflow-y-auto">
                  {filtered.map((p, i) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p.id);
                        setSearch(p.name);
                        setFiltered([]);
                        setTimeout(() => quantityRef.current?.focus(), 0);
                      }}
                      className={`p-2 cursor-pointer ${
                        i === highlightIndex
                          ? "bg-orange-600"
                          : "hover:bg-gray-800"
                      }`}
                    >
                      {p.name} — ₹{p.sellingPrice}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* QUANTITY */}
            <input
              ref={quantityRef}
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addItem();
              }}
              className="w-full p-2 bg-black border border-gray-700 focus:border-orange-500 outline-none"
            />

            <button
              onClick={addItem}
              className="w-full bg-orange-600 p-2 hover:bg-orange-700"
            >
              Add Item
            </button>
          </div>

          {/* RIGHT PANEL */}
          <div className="lg:col-span-2 bg-[#151515] p-5 border border-gray-800">
            <h2 className="mb-4">Invoice Items</h2>

            <table className="w-full text-sm">
              <thead className="border-b border-gray-700 text-gray-400">
                <tr>
                  <th>Name</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {items.map((item, i) => (
                  <tr key={i} className="border-b border-gray-800">
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>₹ {item.price}</td>
                    <td>₹ {item.price * item.quantity}</td>
                    <td>
                      <button
                        onClick={() => removeItem(i)}
                        className="text-red-400"
                      >
                        X
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 text-right text-xl font-semibold">
              Total: ₹ {total}
            </div>

            {/* CUSTOMER */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <input
                placeholder="Customer Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="p-2 bg-black border border-gray-700"
              />

              <input
                placeholder="Phone"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="p-2 bg-black border border-gray-700"
              />
            </div>

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mt-4 p-2 bg-black border border-gray-700"
            >
              <option value="CASH">Cash</option>
              <option value="UPI">UPI</option>
              <option value="CARD">Card</option>
            </select>

            <button
              onClick={handleSubmit}
              className="mt-4 w-full bg-green-600 p-3 hover:bg-green-700"
            >
              Generate Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}