import { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import SubpageBanner from "../components/SubpageBanner";
import { ArticleContext } from "../context/useContext";
import { RiDownloadLine } from "react-icons/ri";
import { CiLock } from "react-icons/ci";
import { Link } from "react-router-dom";
import { PurchaseModal } from "../components/modals";
import { Pagination } from "../components";
import { IoSearchOutline } from "react-icons/io5";
import Breadcrumb from "../components/breadcrumb";
import { decodeId, encodeId } from "../utilities/idUtils";
import { FaBook, FaCalendarAlt } from "react-icons/fa";

export default function ViewArticles() {
  const { journalId } = useParams();
  const actualJournalId = decodeId(journalId);

  const {
    loadingArticles,
    setSelectedArticle,
    activatePaymentMethod,
    setActivePaymentMethod,
    fetchArticlesByJournalId,
    articlesByJournalId,
  } = useContext(ArticleContext);

  // NEW: API now returns { journal: {...}, articles: [...] }
  // Adjust these if your context separates them differently.
  // We destructure from the context shape — update as needed.
  const journal = articlesByJournalId?.journal || null;
  const articles = articlesByJournalId?.articles || (Array.isArray(articlesByJournalId) ? articlesByJournalId : []);

  useEffect(() => {
    fetchArticlesByJournalId(actualJournalId);
  }, [actualJournalId]);

  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentArticles = articles.slice(indexOfFirstItem, indexOfLastItem);

  const filteredArticleBySearch = currentArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.authors.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const dataQuery = searchQuery ? filteredArticleBySearch : currentArticles;

  const handleDownloadClick = (data) => {
    setSelectedArticle(data);
    setActivePaymentMethod(true);
  };

  const formatDate = (isoDate) => {
    if (!isoDate) return "";
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen pt-16 bg-[#F5F3EE]" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      <Navbar />

      <SubpageBanner
        title={journal?.name || "Journal Articles"}
        description={
          journal?.description ||
          "Explore the peer-reviewed articles published under this journal. All works have undergone rigorous ethical review and originality checks."
        }
        meta={
          journal?.publishedDate
            ? [{ icon: <FaCalendarAlt />, label: "Published", value: formatDate(journal.publishedDate) }]
            : []
        }
      />

      <Breadcrumb currentPage="Articles" />

      <main className="w-full max-w-4xl px-4 py-10 mx-auto">
        {/* Section header + search */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b-2 border-[#1C2B46]/15 pb-6 mb-8">
          <div className="flex items-center gap-3">
            <span className="inline-block w-1 h-7 bg-[#C4A35A] rounded-full" />
            <h2
              className="text-2xl md:text-3xl font-bold text-[#1C2B46] tracking-tight"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Journal Articles
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <span className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400 pointer-events-none">
              <IoSearchOutline className="text-[17px]" />
            </span>
            <input
              type="text"
              className="w-full pl-11 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-[#1C2B46] focus:ring-2 focus:ring-[#1C2B46]/10 placeholder:text-gray-400 bg-white shadow-sm transition-all"
              placeholder="Search by title or author…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ fontFamily: "'Georgia', serif" }}
            />
          </div>
        </div>

        {/* Article count badge */}
        {!loadingArticles && articles.length > 0 && (
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-6" style={{ fontFamily: "'Georgia', serif" }}>
            Showing {dataQuery.length} of {articles.length} article{articles.length !== 1 ? "s" : ""}
          </p>
        )}

        {/* Loading skeleton */}
        {loadingArticles && (
          <div className="animate-pulse space-y-5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl px-6 py-6 shadow-sm border border-gray-100">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-4" />
                <div className="space-y-2 mb-5">
                  <div className="h-3.5 bg-gray-200 rounded w-1/2" />
                  <div className="h-3.5 bg-gray-200 rounded w-1/3" />
                  <div className="h-3.5 bg-gray-200 rounded w-2/3" />
                </div>
                <div className="flex gap-3">
                  <div className="h-9 bg-gray-200 rounded-lg w-28" />
                  <div className="h-9 bg-gray-200 rounded-lg w-28" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loadingArticles && dataQuery.length === 0 && (
          <div className="text-center py-20">
            <FaBook className="text-6xl text-gray-200 mx-auto mb-5" />
            <h3 className="text-xl font-semibold text-gray-500 mb-2" style={{ fontFamily: "'Georgia', serif" }}>
              No articles found
            </h3>
            <p className="text-gray-400 text-sm italic" style={{ fontFamily: "'Georgia', serif" }}>
              {searchQuery ? "Try adjusting your search criteria" : "No articles have been published in this journal yet."}
            </p>
          </div>
        )}

        {/* Article list */}
        {!loadingArticles && dataQuery.length > 0 && (
          <div className="space-y-4">
            {dataQuery.map((item, index) => (
              <article
                key={`article-${index}`}
                className="bg-white rounded-xl border border-gray-200 hover:border-[#1C2B46]/30 hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                {/* Left accent */}
                <div className="flex">
                  {/* <div className="w-1 shrink-0 bg-gradient-to-b from-[#1C2B46] to-[#C4A35A] rounded-l-xl" /> */}

                  <div className="flex-1 px-6 py-5">
                    {/* Title */}
                    <Link
                      to={`/article-detail/${encodeId(item.id)}`}
                      state={{ journalId: encodeId(journalId) }}
                      className="block text-[#1C2B46] text-lg font-bold leading-snug hover:text-[#C4A35A] transition-colors duration-200 mb-3 capitalize"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      {item?.title}
                    </Link>

                    {/* Meta fields */}
                    <div className="space-y-1 mb-4">
                      <p className="text-sm text-gray-600" style={{ fontFamily: "'Georgia', serif" }}>
                        <span className="font-semibold text-gray-700">Author(s):</span>
                        <span className="ml-2">{item?.authors}</span>
                      </p>
                      <p className="text-sm text-gray-600" style={{ fontFamily: "'Georgia', serif" }}>
                        <span className="font-semibold text-gray-700">Pages:</span>
                        <span className="ml-2">{item?.pageNumber}</span>
                      </p>
                      {item?.doi && (
                        <p className="text-sm text-gray-600" style={{ fontFamily: "'Georgia', serif" }}>
                          <span className="font-semibold text-gray-700">DOI:</span>
                          <span className="ml-2 font-mono text-xs text-gray-500">{item?.doi}</span>
                        </p>
                      )}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-100 mb-4" />

                    {/* Actions */}
                    <div className="flex gap-3 flex-wrap">
                      <Link
                        to={`/article-detail/${encodeId(item.id)}`}
                        state={{ journalId: encodeId(journalId) }}
                        className="px-5 py-2 text-sm font-medium text-white bg-[#1C2B46] hover:bg-[#142035] rounded-lg transition-colors duration-200"
                        style={{ fontFamily: "'Georgia', serif" }}
                      >
                        View Details
                      </Link>
                      <button
                        onClick={() => handleDownloadClick(item)}
                        className="px-5 py-2 flex items-center gap-2 text-sm font-medium rounded-lg transition-colors duration-200"
                        style={{
                          fontFamily: "'Georgia', serif",
                          background: item.amount === null || item.amount === 0 ? "#f0faf4" : "#F5F3EE",
                          color: item.amount === null || item.amount === 0 ? "#1a6e3c" : "#c0621a",
                          border: `1px solid ${item.amount === null || item.amount === 0 ? "#b6dfc8" : "#E4D3AE"}`,
                        }}
                      >
                        <span className="text-base">
                          {item.amount === null || item.amount === 0 ? <RiDownloadLine /> : <CiLock />}
                        </span>
                        {item.amount === null || item.amount === 0 ? "Free Download" : `Purchase — ₦${item.amount?.toLocaleString()}`}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Pagination
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        setCurrentPage={setCurrentPage}
        totalItems={articles.length}
      />

      <Footer />

      {activatePaymentMethod && <PurchaseModal />}
    </div>
  );
}