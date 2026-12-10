import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import {
  LayoutDashboard,
  ShoppingCart,
  Pill,
  Boxes,
  Receipt,
  Users,
  UserCog,
  LogOut,
  ShieldCheck,
  Stethoscope,
  Sparkles,
  X,
} from "lucide-react";

const Sidebar = ({ isOpen, onClose }) => {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = user?.role === "admin";

  const onLogout = async () => {
    await handleLogout();
    navigate("/login");
  };

  const navItems = [
    {
      to: "/dashboard",
      icon: LayoutDashboard,
      label: isAdmin ? "Executive Analytics" : "Shift Dashboard",
      exact: true,
    },
    {
      to: "/pos",
      icon: ShoppingCart,
      label: "POS Billing",
      badge: "F2",
    },
    {
      to: "/medicines",
      icon: Pill,
      label: "Medicines",
    },
    {
      to: "/inventory",
      icon: Boxes,
      label: "Inventory & FEFO",
    },
    {
      to: "/sales",
      icon: Receipt,
      label: "Sales & Invoices",
    },
    {
      to: "/customers",
      icon: Users,
      label: "Customers",
    },
    ...(isAdmin
      ? [
          {
            to: "/employees",
            icon: UserCog,
            label: "Employee Staff",
            adminOnly: true,
          },
        ]
      : []),
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/40 z-40 lg:hidden backdrop-blur-xs"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-72 bg-white/95 backdrop-blur-xl text-slate-700 flex flex-col border-r border-slate-200/80 shadow-[4px_0_24px_-12px_rgba(15,23,42,0.08)] transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="h-[72px] px-5 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/25 font-extrabold text-base tracking-tight">
              Rx
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-base tracking-tight block leading-tight">
                Rohit Pharma
              </span>
              <span className="text-[10px] uppercase font-bold text-blue-600 tracking-widest">
                Clinical Suite
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
          <div className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            Dispensary Modules
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-[13px] font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-blue-600 group-hover:shadow-2xs"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                      </span>
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg border ${
                          isActive
                            ? "bg-white/15 text-white border-white/25"
                            : "bg-slate-100 text-slate-500 border-slate-200"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}

                    {item.adminOnly && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-indigo-50 text-indigo-700 border border-indigo-200/70"
                        }`}
                      >
                        Admin
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Clinical Guardrail Card */}
        <div className="px-4 pb-3">
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-3.5 text-white relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-blue-500/20 blur-xl" />
            <div className="flex items-center gap-2 text-[11px] font-bold text-blue-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FEFO Smart Protection</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
              Earliest-expiring batches &amp; patient allergy alerts are active at checkout.
            </p>
          </div>
        </div>

        {/* User Profile & Sign Out Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/70">
          <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={
                  user?.profileImage ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user?.name || "Pharmacist"
                  )}&background=2563EB&color=fff&size=80`
                }
                alt="Avatar"
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-blue-100 shrink-0"
              />
              <div className="truncate">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {user?.name || "Staff"}
                </p>
                <p className="text-[11px] text-blue-600 font-semibold capitalize truncate flex items-center gap-1">
                  {isAdmin ? (
                    <ShieldCheck className="w-3 h-3 text-amber-500" />
                  ) : (
                    <Stethoscope className="w-3 h-3 text-blue-600" />
                  )}
                  {user?.role || "employee"}
                </p>
              </div>
            </div>
            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
