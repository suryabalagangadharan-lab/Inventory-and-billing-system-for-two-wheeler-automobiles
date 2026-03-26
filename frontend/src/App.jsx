import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Billing from "./pages/Billing";
import Service from "./pages/Services";
import InvoiceView from "./pages/InvoiceView";
import AppLayout from "./components/layout/AppLayout";
import Purchase from "./pages/Purchase";
import Reports from "./pages/Reports";
import Invoices from "./pages/Invoices";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<Login />} />

        {/* PROTECTED (ALL INSIDE THIS) */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/service" element={<Service />} />
          <Route path="/invoice/:id" element={<InvoiceView />} />
          <Route path="/purchase" element={<Purchase />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/invoices" element={<Invoices />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}