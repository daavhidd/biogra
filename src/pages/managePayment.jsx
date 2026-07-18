import { useState } from "react";
import { PaymentTable } from "../components/tables";
import { FaCalendarAlt } from "react-icons/fa";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";

const ManagePayment = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="w-full">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[#1C2B46]/10 flex items-center justify-center">
            <FaCalendarAlt className="text-[#1C2B46] text-lg" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-lg leading-tight">
              Payment History
            </h4>
            <p className="text-gray-400 text-xs mt-0.5">
              All article purchase transactions
            </p>
          </div>
        </div>
      </div>

      {/* Search + table card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Search bar */}
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="relative max-w-sm">
            <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base" />
            <input
              type="text"
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#1C2B46] focus:ring-2 focus:ring-[#1C2B46]/10 transition-all placeholder:text-gray-400"
              placeholder="Search by email address…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <PaymentTable searchQuery={searchQuery} />
      </div>
    </section>
  );
};

export default ManagePayment;