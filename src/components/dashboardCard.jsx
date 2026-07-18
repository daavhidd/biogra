import { useContext } from "react";
import { ArticleContext } from "../context/useContext";

const DashboardCard = ({ title, value, icon, color, bg }) => {
  const { loading } = useContext(ArticleContext);

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
      {/* Icon */}
      <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${bg ?? "bg-gray-100"} ${color ?? "text-gray-500"}`}>
        {icon}
      </div>

      {/* Value */}
      {loading ? (
        <div className="h-8 w-16 bg-gray-100 rounded-lg animate-pulse" />
      ) : (
        <span className="text-2xl font-bold text-gray-900">{value}</span>
      )}

      {/* Title */}
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
        {title}
      </p>
    </div>
  );
};

export default DashboardCard;