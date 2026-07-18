import { CiLock } from "react-icons/ci";
import { toast } from "react-toastify";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import SubpageBanner from "../components/SubpageBanner";
import { useParams, useLocation } from "react-router-dom";
import { RiDownloadLine } from "react-icons/ri";
import Endpoint from "../utilities/endpoints";
import { PurchaseModal } from "../components/modals";
import { ArticleContext } from "../context/useContext";
import { RotatingLines } from "react-loader-spinner";
import { useEffect, useState, useContext } from "react";
import Breadcrumb from "../components/breadcrumb";
import { decodeId } from "../utilities/idUtils";
import { FaHashtag, FaLayerGroup, FaFolderOpen } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";

function ArticleDetails() {
  const { articleId } = useParams();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [articleArray, setArticleArray] = useState([]);
  const { activatePaymentMethod, setActivePaymentMethod, setSelectedArticle } = useContext(ArticleContext);
  const actualArticleId = decodeId(articleId);
  const journalId = location.state?.journalId;

  useEffect(() => {
    const fetchArticleDetail = async () => {
      setLoading(true);
      try {
        const response = await Endpoint.getArticleById(actualArticleId);
        if (response.status === 200) {
          setArticleArray(response?.data);
        } else {
          toast("An error occurred, please try again.");
        }
      } catch (error) {
        toast("An error occurred, please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchArticleDetail();
  }, [actualArticleId]);

  if (loading) {
    return (
      <section className="fixed inset-0 flex items-center justify-center bg-[#F5F3EE] z-50">
        <RotatingLines
          visible={true}
          height="52"
          width="52"
          strokeColor="#1C2B46"
          strokeWidth="3"
          animationDuration="0.75"
          ariaLabel="rotating-lines-loading"
        />
      </section>
    );
  }

  const isFree =
    articleArray.amount === null ||
    articleArray.amount === 0 ||
    articleArray.amount === undefined;


  const keywords = articleArray?.keywords
    ? articleArray.keywords.split(",").map((k) => k.trim()).filter(Boolean)
    : [];

  const handleAction = () => {
    setSelectedArticle(articleArray);
    setActivePaymentMethod(true);
  };

  return (
    <div
      className="min-h-screen pt-16 bg-[#F5F3EE]"
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
    >
      <Navbar />

      <SubpageBanner
        // title={articleArray?.title || "Article Details"}
      />

      <Breadcrumb
        currentPage="Article Details"
        parentPage="Articles"
        parentLink={`/viewArticles/${decodeId(journalId)}`}
      />

      <main className="w-full max-w-6xl px-4 py-10 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">

          {/* ── LEFT SIDEBAR ── */}
          <aside className="space-y-4">

            {/* Download / Purchase CTA */}
            <div className="bg-[#1C2B46] rounded-xl overflow-hidden">
              <div className="px-5 py-4">
                <p className="text-white/60 text-xs uppercase tracking-widest mb-1">
                  {isFree ? "Open Access" : "Premium Article"}
                </p>
                {!isFree && (
                  <p className="text-[#C4A35A] text-xl font-bold mb-3">
                    ₦{articleArray.amount?.toLocaleString()}
                  </p>
                )}
                <button
                  onClick={handleAction}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    isFree
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-[#C4A35A] hover:bg-[#A9863F] text-white"
                  }`}
                >
                  {isFree ? (
                    <RiDownloadLine className="text-base" />
                  ) : (
                    <CiLock className="text-base" />
                  )}
                  {isFree ? "Free Download" : "Purchase & Download"}
                </button>
              </div>
            </div>

            {/* Article Info Card */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-5 py-3 bg-[#ECE7DD] border-b border-gray-200">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1C2B46]">
                  Article Info
                </p>
              </div>


              {/* DOI */}
              {articleArray?.doi && (
                <div className="px-5 py-4 border-b border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <HiOutlineExternalLink className="text-[#C4A35A] text-xs" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      DOI
                    </span>
                  </div>
                  <p className="text-xs font-mono text-gray-700 break-all">{articleArray?.doi}</p>
                </div>
              )}

              {/* Pages */}
              {articleArray?.pageNumber && (
                <div className="px-5 py-4 border-b border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <FaHashtag className="text-[#C4A35A] text-xs" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Pages
                    </span>
                  </div>
                  <p className="text-sm text-gray-800">{articleArray?.pageNumber}</p>
                </div>
              )}

              {/* Keywords */}
              {keywords.length > 0 && (
                <div className="px-5 py-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block mb-2">
                    Keywords
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {keywords.map((kw, i) => (
                      <span
                        key={i}
                        className="inline-block text-xs bg-[#ECE7DD] text-[#1C2B46] border border-[#1C2B46]/10 rounded-full px-2.5 py-1"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Issue & Section placeholders */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-5 py-3 bg-[#ECE7DD] border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <FaLayerGroup className="text-[#C4A35A] text-xs" />
                  <p className="text-xs font-bold uppercase tracking-widest text-[#1C2B46]">Issue</p>
                </div>
              </div>
              <div className="px-5 py-4 text-sm text-gray-400 italic">Not specified</div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-5 py-3 bg-[#ECE7DD] border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <FaFolderOpen className="text-[#C4A35A] text-xs" />
                  <p className="text-xs font-bold uppercase tracking-widest text-[#1C2B46]">Section</p>
                </div>
              </div>
              <div className="px-5 py-4 text-sm text-gray-400 italic">Not specified</div>
            </div>
          </aside>

          {/* ── MAIN CONTENT ── */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">

            {/* Title block */}
            <div className="px-8 pt-8 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-block w-1 h-6 bg-[#C4A35A] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#C4A35A]">
                  Research Article
                </span>
              </div>
              <h1
                className="text-2xl md:text-3xl font-bold text-[#1C2B46] leading-snug mb-5"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {articleArray?.title}
              </h1>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block w-6 h-0.5 bg-[#C4A35A]" />
                <span className="inline-block w-2 h-0.5 bg-[#C4A35A]/40" />
              </div>
              {articleArray?.authors && (
                <p className="text-sm font-semibold text-gray-600 mt-3">
                  {articleArray.authors}
                </p>
              )}
            </div>

            {/* Abstract */}
            <div className="px-8 py-7 border-b border-gray-100">
              <h2
                className="text-lg font-bold text-[#1C2B46] mb-4 flex items-center gap-2"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Abstract
              </h2>
              <p
                className="text-sm md:text-base text-gray-700 leading-relaxed text-justify"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {articleArray?.abstract || "No abstract available for this article."}
              </p>
            </div>

            {/* Bottom action row */}
            <div className="px-8 py-5 bg-[#F5F3EE] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-gray-400 italic">
                All articles are subject to peer-review and originality checks.
              </p>
              <button
                onClick={handleAction}
                className={`flex items-center gap-2 py-2.5 px-6 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                  isFree
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-[#1C2B46] hover:bg-[#142035] text-white"
                }`}
              >
                {isFree ? <RiDownloadLine /> : <CiLock />}
                {isFree ? "Download Article" : "Purchase Article"}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {activatePaymentMethod && <PurchaseModal />}
    </div>
  );
}

export default ArticleDetails;