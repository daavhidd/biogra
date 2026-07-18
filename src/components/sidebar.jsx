import { Link, useLocation } from "react-router-dom";
import { BiSolidDashboard } from "react-icons/bi";
import { TfiReceipt } from "react-icons/tfi";
import { CiLogin } from "react-icons/ci";
import { BsImage } from "react-icons/bs";
import { FaCalendarAlt, FaUserFriends } from "react-icons/fa";
import { logOutAdminUser, USER_KEY } from "../utilities/auth";
import { useMemo } from "react";

// User IDs allowed to see Manage Admin
const ADMIN_ALLOWED_IDS = [1, 2, 3];

const allSideItems = [
  { title: "Dashboard",       icon: <BiSolidDashboard />, route: "/admin",                          adminOnly: false },
  { title: "Manage Admin",    icon: <FaUserFriends />,    route: "/admin/manage-admin",             adminOnly: true  },
  { title: "Manage Journal",  icon: <TfiReceipt />,       route: "/admin/manage-journal",           adminOnly: false },
  { title: "Manage Article",  icon: <BsImage />,          route: "/admin/manage-article",           adminOnly: false },
  { title: "Payment History", icon: <FaCalendarAlt />,    route: "/admin/manage-payment-history",   adminOnly: false },
];

const SideBar = ({ isOpen, onClose }) => {
  const { pathname } = useLocation();

  // Read user from localStorage once
  const user = useMemo(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const userId   = user?.userId   ?? null;
  const fullName = user?.fullName  ?? user?.username ?? "Admin";
  const username = user?.username  ?? "";

  // Derive initials from fullName
  const initials = fullName
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const canSeeAdmin = ADMIN_ALLOWED_IDS.includes(Number(userId));

  const sideItems = allSideItems.filter(
    (item) => !item.adminOnly || canSeeAdmin
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[50] lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed top-[69px] left-0 bottom-0 w-[270px] z-[60]
          bg-white border-r border-gray-200 shadow-xl
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:shadow-none
        `}
      >
        {/* Logged-in user card */}
        

        {/* Nav label */}
        <div className="px-5 pt-4 pb-2">
          <p className="text-[10px] uppercase tracking-[0.18em] text-gray-400 font-semibold">
            Main Menu
          </p>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-4">
          {sideItems.map((item) => {
            const isActive = pathname === item.route;
            return (
              <Link
                key={item.title}
                to={item.route}
                onClick={onClose}
                className={`
                  group flex items-center gap-3 px-4 py-[11px] rounded-xl
                  text-[15px] font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#1C2B46] text-white shadow-md shadow-[#1C2B46]/30"
                      : "text-gray-600 hover:bg-[#1C2B46]/8 hover:text-[#1C2B46]"
                  }
                `}
              >
                <span
                  className={`text-xl flex-shrink-0 transition-colors duration-200 ${
                    isActive
                      ? "text-[#C4A35A]"
                      : "text-gray-400 group-hover:text-[#1C2B46]"
                  }`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.title}</span>
                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-[#C4A35A]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="mx-5 border-t border-gray-100" />

        {/* Logout */}
        <div className="px-4 pt-5 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#1C2B46] flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">{initials}</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate leading-tight">
                {fullName}
              </p>
              <p className="text-xs text-gray-400 truncate mt-0.5">
                @{username}
              </p>
            </div>
          </div>
        </div>
        <div className="px-3 py-4">
          <button
            onClick={logOutAdminUser}
            className="w-full flex items-center gap-3 px-4 py-[11px] rounded-xl text-[15px] font-medium text-red-500 hover:bg-red-50 transition-all duration-200"
          >
            <span className="text-xl">
              <CiLogin />
            </span>
            Log Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default SideBar;