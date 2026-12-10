import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAdminDashboard } from "../dashboard.api";
import { useToast } from "../../../components/ui/Toast";
import Badge from "../../../components/ui/Badge";
import { TableSkeleton } from "../../../components/ui/Skeleton";
import {
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Pill,
  Users,
  AlertTriangle,
  Clock,
  ArrowUpRight,
  Receipt,
} from "lucide-react";

const AdminDashboard = () => {
  const { addToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("month");
  const [customDates, setCustomDates] = useState({ startDate: "", endDate: "" });

  const fetchDashboardData = async (selectedPeriod = period) => {
    setLoading(true);
    try {
      const params = { period: selectedPeriod };
      if (selectedPeriod === "custom" && customDates.startDate && customDates.endDate) {
        params.startDate = customDates.startDate;
        params.endDate = customDates.endDate;
      }
      const res = await getAdminDashboard(params);
      setData(res);
    } catch (err) {
      addToast(err.message || "Failed to load admin analytics", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData(period);
  }, [period]);

  const handleCustomDateSubmit = (e) => {
    e.preventDefault();
    if (!customDates.startDate || !customDates.endDate) {
      addToast("Please select both start and end dates", "warning");
      return;
    }
    setPeriod("custom");
    fetchDashboardData("custom");
  };

  const stats = data?.stats || {};
  const trends = data?.monthlyTrends || [];
  const alerts = data?.alerts || {};

  const maxTrendVal = Math.max(...trends.map((t) => Math.max(t.revenue, t.profit)), 100);

  return (
    <div className="space-y-6">
      {/* Top Header & Date Filter Bar */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-7 text-white shadow-xl shadow-slate-900/10">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-blue-200 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Rohit Pharma Executive Suite
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Executive Pharmacy Analytics
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Real-time business performance, FEFO margin intelligence, low-stock reorders, and live MongoDB sales telemetry.
            </p>
          </div>

          {/* Date Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex p-1 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm">
              {[
                { id: "today", label: "Today" },
                { id: "week", label: "Week" },
                { id: "month", label: "Month" },
                { id: "year", label: "Year" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPeriod(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    period === tab.id
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleCustomDateSubmit}
              className="flex flex-wrap items-center gap-1.5 text-xs bg-white/10 border border-white/10 p-1.5 rounded-2xl"
            >
              <input
                type="date"
                value={customDates.startDate}
                onChange={(e) => setCustomDates({ ...customDates, startDate: e.target.value })}
                className="px-2.5 py-1 rounded-xl bg-slate-900/70 border border-white/15 text-white text-xs focus:outline-none"
              />
              <span className="text-slate-400 px-0.5">to</span>
              <input
                type="date"
                value={customDates.endDate}
                onChange={(e) => setCustomDates({ ...customDates, endDate: e.target.value })}
                className="px-2.5 py-1 rounded-xl bg-slate-900/70 border border-white/15 text-white text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition"
              >
                Filter
              </button>
            </form>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-white p-8 rounded-3xl border border-slate-200/80">
          <TableSkeleton rows={6} cols={4} />
        </div>
      ) : (
        <>
          {/* Top KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Total Gross Revenue
                </span>
                <div className="w-9 h-9 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-black text-slate-900 tracking-tight tabular-nums">
                ${stats.revenue?.toFixed(2) || "0.00"}
              </div>
              <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>From {stats.salesCount || 0} completed invoices</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Net Realized Profit
                </span>
                <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-black text-emerald-700 tracking-tight tabular-nums">
                ${stats.profit?.toFixed(2) || "0.00"}
              </div>
              <div className="text-[11px] text-slate-500">
                Calculated strictly via FEFO purchase batch costs
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Average Order Value
                </span>
                <div className="w-9 h-9 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <ShoppingCart className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-black text-slate-900 tracking-tight tabular-nums">
                ${stats.averageOrderValue?.toFixed(2) || "0.00"}
              </div>
              <div className="text-[11px] text-slate-500">
                Per customer transaction basket
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-3 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-500 to-blue-500" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  Active Drug Catalog
                </span>
                <div className="w-9 h-9 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <Pill className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-black text-slate-900 tracking-tight tabular-nums">
                {stats.totalMedicines || 0} Meds
              </div>
              <div className="text-[11px] text-slate-500">
                Across {stats.totalCategories || 0} dosage formulation categories
              </div>
            </div>
          </div>

          {/* Secondary KPI Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-medium text-slate-500 block">
                  Pharmacy Employees
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {stats.activeEmployees || 0} Active / {stats.totalEmployees || 0} Total
                </span>
              </div>
            </div>

            <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-amber-800 font-semibold block">
                  Low-Stock Medications
                </span>
                <span className="text-base font-extrabold text-amber-950">
                  {stats.lowStockCount || 0} Under Reorder Threshold
                </span>
              </div>
            </div>

            <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200/80 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-rose-800 font-semibold block">
                  Expiring Within 60 Days
                </span>
                <span className="text-base font-extrabold text-rose-950">
                  {stats.expiringCount || 0} Batches Requiring FEFO
                </span>
              </div>
            </div>
          </div>

          {/* Revenue & Profit Trends Visualizer */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base tracking-tight">
                  Monthly Financial Trends
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Dynamic month-by-month revenue vs net realized profit
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  <span>Gross Revenue</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>Net Profit</span>
                </div>
              </div>
            </div>

            {trends.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs">
                No monthly sales history found for visualization.
              </div>
            ) : (
              <div className="space-y-4 pt-1">
                {trends.map((item, idx) => {
                  const revWidth = Math.min(100, (item.revenue / maxTrendVal) * 100);
                  const profitWidth = Math.min(100, (item.profit / maxTrendVal) * 100);

                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-50/70 hover:bg-slate-50 border border-slate-100 space-y-2 text-xs transition"
                    >
                      <div className="flex flex-wrap justify-between gap-2 font-bold text-slate-800">
                        <span>
                          {item.name}{" "}
                          <span className="text-slate-400 font-medium">
                            ({item.sales} Invoices)
                          </span>
                        </span>
                        <span className="space-x-4 font-mono tabular-nums">
                          <span className="text-blue-700">Rev: ${item.revenue.toFixed(2)}</span>
                          <span className="text-emerald-700">
                            Profit: ${item.profit.toFixed(2)}
                          </span>
                        </span>
                      </div>
                      <div className="w-full bg-slate-200/70 rounded-full h-2.5 overflow-hidden">
                        <div
                          style={{ width: `${revWidth}%` }}
                          className="bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full h-full transition-all duration-500"
                        />
                      </div>
                      <div className="w-full bg-slate-200/70 rounded-full h-2 overflow-hidden">
                        <div
                          style={{ width: `${profitWidth}%` }}
                          className="bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full h-full transition-all duration-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Two Columns: Recent Transactions & Alerts List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Sales Table */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-blue-600" />
                  <span>Recent Sales Invoices</span>
                </h3>
                <Link
                  to="/sales"
                  className="text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  View All Invoices &rarr;
                </Link>
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                {data?.recentSales?.length === 0 ? (
                  <div className="p-6 text-center text-slate-400">No recent sales.</div>
                ) : (
                  data?.recentSales?.map((sale) => (
                    <div
                      key={sale._id}
                      className="p-4 flex items-center justify-between hover:bg-slate-50/80 transition"
                    >
                      <div>
                        <div className="font-mono font-bold text-blue-700">
                          {sale.invoiceNumber}
                        </div>
                        <div className="text-slate-500 text-[11px] mt-0.5">
                          {sale.customerName} • By {sale.soldByName}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-black text-slate-900 text-sm tabular-nums">
                          ${Number(sale.grandTotal).toFixed(2)}
                        </div>
                        <Badge
                          variant={sale.status === "completed" ? "success" : "danger"}
                          size="xs"
                        >
                          {sale.paymentMethod}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Low-Stock & Expiring Priority Monitor */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Low-Stock &amp; Expiring Attention</span>
                </h3>
                <Link
                  to="/inventory"
                  className="text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  Inventory &rarr;
                </Link>
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                {alerts.lowStockMedicines?.length === 0 && alerts.expiringBatches?.length === 0 ? (
                  <div className="p-6 text-center text-slate-400">
                    Stock levels are optimal and no batches are near expiry.
                  </div>
                ) : (
                  <>
                    {alerts.lowStockMedicines?.slice(0, 4).map((m) => (
                      <div
                        key={m.medicine._id}
                        className="p-4 flex items-center justify-between hover:bg-amber-50/40 transition"
                      >
                        <div>
                          <div className="font-bold text-slate-900">{m.medicine.name}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Category: {m.medicine.category}
                          </div>
                        </div>
                        <span className="font-bold text-rose-600 text-xs bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200/70">
                          {m.currentStock} Left (Min: {m.minStockLevel})
                        </span>
                      </div>
                    ))}

                    {alerts.expiringBatches?.slice(0, 3).map((b) => (
                      <div
                        key={b._id}
                        className="p-4 flex items-center justify-between hover:bg-rose-50/40 transition"
                      >
                        <div>
                          <div className="font-bold text-slate-900">
                            Batch {b.batchNumber} ({b.medicine?.name})
                          </div>
                          <div className="text-[11px] text-rose-600 mt-0.5">
                            Expires: {new Date(b.expiryDate).toLocaleDateString()}
                          </div>
                        </div>
                        <span className="font-mono font-bold text-slate-700 text-xs bg-slate-100 px-2.5 py-1 rounded-full">
                          {b.quantity} Units
                        </span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
