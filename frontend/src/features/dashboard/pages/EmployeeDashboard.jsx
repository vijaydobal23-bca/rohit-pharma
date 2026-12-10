import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { getEmployeeDashboard } from "../dashboard.api";
import { useToast } from "../../../components/ui/Toast";
import Badge from "../../../components/ui/Badge";
import { TableSkeleton } from "../../../components/ui/Skeleton";
import {
  ShoppingCart,
  Receipt,
  Pill,
  Boxes,
  ArrowRight,
  Stethoscope,
} from "lucide-react";

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const res = await getEmployeeDashboard();
        setData(res);
      } catch (err) {
        addToast(err.message || "Failed to load shift overview", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome & Register Shift Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-slate-900/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="absolute -right-10 -top-10 w-52 h-52 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/15 text-blue-100 text-[11px] font-bold backdrop-blur-xs">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Rohit Pharma • Active Dispensary Shift</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.name || "Pharmacist"}
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
            Terminal register #01 is online with automated FEFO batch prioritization and patient allergy detection.
          </p>
        </div>

        <Link
          to="/pos"
          className="relative z-10 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-white text-slate-900 font-extrabold text-sm shadow-lg hover:bg-blue-50 transition active:scale-[0.98] self-start sm:self-auto"
        >
          <ShoppingCart className="w-4 h-4 text-blue-600" />
          <span>Open POS Workstation (F2)</span>
        </Link>
      </div>

      {loading ? (
        <div className="bg-white p-8 rounded-3xl border border-slate-200/80">
          <TableSkeleton rows={4} cols={3} />
        </div>
      ) : (
        <>
          {/* Shift Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Today&apos;s Dispensed Sales
              </span>
              <div className="text-3xl font-black text-slate-900 tracking-tight tabular-nums">
                ${data?.todaySalesTotal?.toFixed(2) || "0.00"}
              </div>
              <p className="text-[11px] text-blue-600 font-bold">
                Your personal shift total
              </p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Prescriptions Filled Today
              </span>
              <div className="text-3xl font-black text-blue-700 tracking-tight tabular-nums">
                {data?.todayTransactionsCount || 0} Bills
              </div>
              <p className="text-[11px] text-slate-500">
                Completed cashier checkouts
              </p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Low-Stock Alerts
              </span>
              <div className="text-3xl font-black text-amber-600 tracking-tight tabular-nums">
                {data?.lowStockAlerts?.length || 0} Meds
              </div>
              <p className="text-[11px] text-slate-500">
                Under minimum dispensary threshold
              </p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 to-pink-500" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                FEFO Priority Batches
              </span>
              <div className="text-3xl font-black text-rose-600 tracking-tight tabular-nums">
                {data?.expiringAlerts?.length || 0} Batches
              </div>
              <p className="text-[11px] text-slate-500">
                Expiring within 60 days
              </p>
            </div>
          </div>

          {/* Quick Action Navigation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/pos"
              className="p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-blue-400 hover:shadow-lg hover:-translate-y-0.5 transition-all group block space-y-2.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold group-hover:scale-105 transition">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm flex items-center justify-between">
                <span>POS Billing Workstation</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Dispense medication, scan barcodes, apply discounts, and generate thermal cash receipts.
              </p>
            </Link>

            <Link
              to="/medicines"
              className="p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-sky-400 hover:shadow-lg hover:-translate-y-0.5 transition-all group block space-y-2.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold group-hover:scale-105 transition">
                <Pill className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm flex items-center justify-between">
                <span>Medicine Catalog</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Look up active chemical compositions, prescription requirements, and pricing monographs.
              </p>
            </Link>

            <Link
              to="/inventory"
              className="p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-indigo-400 hover:shadow-lg hover:-translate-y-0.5 transition-all group block space-y-2.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold group-hover:scale-105 transition">
                <Boxes className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm flex items-center justify-between">
                <span>FEFO Inventory &amp; Batches</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Inspect physical shelf locations, check expiration dates, and perform manual stock adjustments.
              </p>
            </Link>
          </div>

          {/* Recent Shift Invoices */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                <Receipt className="w-4 h-4 text-blue-600" />
                <span>Your Recent Dispensation Invoices</span>
              </h3>
              <Link
                to="/sales"
                className="text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                View Full Sales History &rarr;
              </Link>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {data?.myRecentSales?.length === 0 ? (
                <div className="p-6 text-center text-slate-400">
                  You have not dispensed any bills yet during this shift.
                </div>
              ) : (
                data?.myRecentSales?.map((sale) => (
                  <div
                    key={sale._id}
                    className="p-4 flex items-center justify-between hover:bg-slate-50/80 transition"
                  >
                    <div>
                      <div className="font-mono font-bold text-blue-700">
                        {sale.invoiceNumber}
                      </div>
                      <div className="text-slate-500 text-[11px] mt-0.5">
                        {sale.customerName} •{" "}
                        {new Date(sale.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-slate-900 text-sm tabular-nums">
                        ${Number(sale.grandTotal).toFixed(2)}
                      </div>
                      <Badge
                        variant={sale.status === "completed" ? "success" : "default"}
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
        </>
      )}
    </div>
  );
};

export default EmployeeDashboard;
