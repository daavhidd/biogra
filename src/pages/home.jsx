import { useContext, useEffect, useState } from "react";
import { ArticleContext } from "../context/useContext";
import { DashboardCard } from "../components";
import { USER_KEY } from "../utilities/auth";
import Endpoint from "../utilities/endpoints";
import {
  HiOutlineDocumentText,
  HiOutlineArrowDownTray,
  HiOutlineTrophy,
} from "react-icons/hi2";
import ArticleDownloadTable from "../components/tables/ArticleDownloadTable";

const Home = () => {
  const { state } = useContext(ArticleContext);
  const publishedArticle = state.allPublishedArticle;
  const downloadedArticle = state.allDownloadedArticle;

  const [adminName, setAdminName] = useState("Admin");
  const [bestSelling, setBestSelling] = useState(null);
  const [loadingBest, setLoadingBest] = useState(false);
  const [articlesWithCount, setArticlesWithCount] = useState([]);
  const [loadingTable, setLoadingTable] = useState(false);

  // Get admin name from localStorage
  useEffect(() => {
    const userData = localStorage.getItem(USER_KEY);
    if (userData) {
      const parsed = JSON.parse(userData);
      // Use fullName if available, fall back to username
      setAdminName(parsed?.fullName || parsed?.username || "Admin");
    }
  }, []);

  // Fetch best selling article
  useEffect(() => {
    const fetchBestSelling = async () => {
      try {
        setLoadingBest(true);
        const response = await Endpoint.getBestSellingArticle();
        setBestSelling(response?.data ?? null);
      } catch (err) {
        console.error("Error fetching best selling article:", err);
      } finally {
        setLoadingBest(false);
      }
    };
    fetchBestSelling();
  }, []);

  // Fetch articles with download count
  useEffect(() => {
    const fetchArticlesWithCount = async () => {
      try {
        setLoadingTable(true);
        const response = await Endpoint.getArticlesWithDownloadCount();
        setArticlesWithCount(response?.data ?? []);
      } catch (err) {
        console.error("Error fetching articles with download count:", err);
      } finally {
        setLoadingTable(false);
      }
    };
    fetchArticlesWithCount();
  }, []);

  const statistics = [
    {
      title: "Total Published",
      value: publishedArticle ?? 0,
      icon: <HiOutlineDocumentText className="text-2xl" />,
      color: "text-[#1C2B46]",
      bg: "bg-[#1C2B46]/10",
    },
    {
      title: "Total Downloaded",
      value: downloadedArticle ?? 0,
      icon: <HiOutlineArrowDownTray className="text-2xl" />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Total Journals",
      value: state?.allJournals?.length ?? 0,
      icon: <HiOutlineTrophy className="text-2xl" />,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <section className="w-full flex flex-col gap-6">
      {/* Greeting */}
      <div>
        <h4 className="font-bold text-gray-900 text-xl leading-tight">
          Welcome back, {adminName}
        </h4>
        <p className="text-gray-400 text-sm mt-1">
          Here's what's happening today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statistics.map((item, index) => (
          <DashboardCard key={index} {...item} />
        ))}
      </div>

      {/* Best selling article */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <HiOutlineTrophy className="text-[#C4A35A] text-lg" />
          <h5 className="font-semibold text-gray-800 text-sm">
            Best Selling Article
          </h5>
        </div>

        {loadingBest ? (
          <div className="flex items-center gap-2 text-gray-400 text-sm py-4">
            <div className="h-4 w-4 border-2 border-[#1C2B46] border-t-transparent rounded-full animate-spin" />
            Loading…
          </div>
        ) : bestSelling ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800 leading-snug">
                {bestSelling.title}
              </p>
              <p className="text-xs text-gray-400 mt-1">{bestSelling.authors}</p>
              <p className="text-xs text-[#1C2B46] font-medium mt-0.5">
                {bestSelling.journal}
              </p>
            </div>
            <div className="flex-shrink-0 flex flex-col items-center justify-center h-16 w-16 rounded-2xl bg-[#C4A35A]/10">
              <span className="text-xl font-bold text-[#C4A35A]">
                {bestSelling.totalSales}
              </span>
              <span className="text-[10px] text-[#C4A35A] font-semibold uppercase tracking-wide">
                Sales
              </span>
            </div>
          </div>
        ) : (
          <p className="text-gray-400 text-sm py-2">No data available.</p>
        )}
      </div>

      {/* Articles download count table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <HiOutlineArrowDownTray className="text-[#1C2B46] text-lg" />
          <h5 className="font-semibold text-gray-800 text-sm">
            Article Download Stats
          </h5>
        </div>
        <ArticleDownloadTable data={articlesWithCount} loading={loadingTable} />
      </div>
    </section>
  );
};

export default Home;