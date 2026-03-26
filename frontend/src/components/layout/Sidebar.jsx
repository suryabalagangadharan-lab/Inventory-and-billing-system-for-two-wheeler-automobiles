import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Products", path: "/products" },
  { name: "Billing", path: "/billing" },
  { name: "Purchase", path: "/purchase" },
  { name: "Service", path: "/service" },
  { name: "Reports", path: "/reports" },
  { name: "Invoices", path: "/invoices" },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#111] text-white min-h-screen p-5 relative">

      {/* angled edge */}
      {/* <div className="absolute top-0 right-0 w-6 h-full bg-gradient-to-b from-orange-500 to-transparent skew-x-[-10deg]" /> */}

      <h1 className="text-2xl font-bold mb-10 tracking-wide">
        SHOP
      </h1>

      <nav className="space-y-3">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 border ${
                isActive
                  ? "border-orange-500 text-orange-400"
                  : "border-transparent hover:border-gray-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}