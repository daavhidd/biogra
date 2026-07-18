import { toast } from "react-toastify";
import { useContext, useState } from "react";
import Endpoint from "../utilities/endpoints";
import { ArticleTable } from "../components/tables";
import { ArticleContext } from "../context/useContext";
import { InputSelect, LoadingSpinner } from "../components";
import { BsImage } from "react-icons/bs";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import {
  CreateArticle,
  DeleteArticleModal,
  EditArticleModal,
} from "../components/modals";

const ManageArticle = () => {
  const {
    state,
    setLoading,
    editArticle,
    closeArticle,
    createArticle,
    openArticle,
    closeEditArticleModal,
    selectedJournalId,
    setSelectedJournalId,
    articlesByJournalId,
    setArticlesByJournalId,
  } = useContext(ArticleContext);
  const journalArray = state.allJournals;

  const [activeId, setActiveId] = useState(0);
  const [activeArticle, setActiveArticle] = useState(null);
  const [loadingView, setLoadingView] = useState(false);
  const [deletearticle, setDeleteArticle] = useState(false);
  const [selectedJournalMeta, setSelectedJournalMeta] = useState(null);

  const handleJournalChange = (e) => {
    setSelectedJournalId(e.target.value);
  };

  const updateActiveId = (article) => {
    setActiveId(article?.id);
    setActiveArticle(article);
  };

  const handleDeleteArticle = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.deleteArticle(activeId);
      if (response.data === true) {
        fetchArticlesByJournalId(selectedJournalId);
        setDeleteArticle(false);
        setLoading(false);
        toast.success("Article deleted successfully.");
      } else {
        setLoading(false);
        toast.error(response?.data?.message || "Something went wrong, try again");
      }
    } catch (error) {
      setLoading(false);
      toast.error(error?.data?.message || "Something went wrong, try again");
      console.error("Error deleting article:", error);
    }
  };

  const handleFormDataSubmitAction = async (formData) => {
    try {
      setLoading(true);
      const response = await Endpoint.createArticle(formData);
      if (response?.data === true) {
        setLoading(false);
        toast.success("Article created successfully");
        closeArticle();
        fetchArticlesByJournalId(selectedJournalId);
      } else {
        setLoading(false);
        toast.error(
          response?.data?.message ||
            "An error occurred while creating the article, please try again"
        );
      }
    } catch (err) {
      setLoading(false);
      console.error("Error creating article:", err);
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  const handleEditArticleForm = async (formData) => {
    try {
      setLoading(true);
      const response = await Endpoint.updateArticle(activeId, formData);
      if (response.data === true) {
        setLoading(false);
        toast.success(response?.data?.message || "Article updated successfully");
        closeEditArticleModal(); // ← close the modal on success
        fetchArticlesByJournalId(selectedJournalId);
      } else {
        setLoading(false);
        toast.error(response?.data?.message || "Update failed, please try again");
      }
    } catch (err) {
      setLoading(false);
      toast.error(err?.data?.message || "Something went wrong");
      console.error("Error editing article:", err);
    }
  };

  const fetchArticlesByJournalId = async (journalId) => {
    if (!journalId || journalId === 0) {
      toast.error("Please select a journal first");
      return;
    }
    try {
      setLoadingView(true);
      const response = await Endpoint.getArticlesByJournalId(journalId);
      const data = response.data;
      if (data?.articles && data.articles.length === 0) {
        toast.info("No articles found for this journal.");
        setArticlesByJournalId([]);
        setSelectedJournalMeta(data?.journal ?? null);
      } else {
        setArticlesByJournalId(data?.articles ?? []);
        setSelectedJournalMeta(data?.journal ?? null);
      }
      setLoadingView(false);
    } catch (err) {
      setLoadingView(false);
      console.error(err);
      toast.error("Failed to fetch articles, please try again");
    }
  };

  const hasArticles = articlesByJournalId.length > 0;

  return (
    <>
      <section className="w-full">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#1C2B46]/10 flex items-center justify-center">
              <BsImage className="text-[#1C2B46] text-lg" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg leading-tight">
                Manage Articles
              </h4>
              {selectedJournalMeta ? (
                <p className="text-gray-400 text-xs mt-0.5 max-w-xs truncate">
                  {selectedJournalMeta.name}
                </p>
              ) : (
                <p className="text-gray-400 text-xs mt-0.5">
                  Select a journal to view its articles
                </p>
              )}
            </div>
          </div>

          {hasArticles && (
            <button
              onClick={() => openArticle()}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] rounded-xl transition-colors shadow-md shadow-[#1C2B46]/20"
            >
              + Add Article
            </button>
          )}
        </div>

        {/* Journal picker */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
            Filter by Journal
          </p>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <InputSelect
                options={journalArray.map((journal) => ({
                  value: journal.id,
                  label: journal.name,
                }))}
                value={selectedJournalId}
                onChange={handleJournalChange}
                defaultOptionText="Select a journal…"
              />
            </div>
            <button
              onClick={() => fetchArticlesByJournalId(selectedJournalId)}
              disabled={loadingView}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] disabled:opacity-60 rounded-xl transition-colors shadow-md shadow-[#1C2B46]/20 whitespace-nowrap"
            >
              {loadingView ? (
                <LoadingSpinner />
              ) : (
                <>
                  <HiOutlineMagnifyingGlass className="text-base" />
                  View Articles
                </>
              )}
            </button>
          </div>
        </div>

        {/* Articles section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {!hasArticles ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="h-14 w-14 rounded-2xl bg-gray-100 flex items-center justify-center">
                <BsImage className="text-gray-300 text-2xl" />
              </div>
              <div className="text-center">
                <p className="text-gray-700 text-sm font-medium">
                  No articles to display
                </p>
                <p className="text-gray-400 text-xs mt-1 max-w-xs">
                  Select a journal above and click "View Articles", or add a new article to get started.
                </p>
              </div>
              <button
                onClick={() => openArticle()}
                className="mt-1 flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] rounded-xl transition-colors shadow-md shadow-[#1C2B46]/20"
              >
                + Add Article
              </button>
            </div>
          ) : (
            <ArticleTable
              onUpdateActiveId={updateActiveId}
              setDeleteArticle={setDeleteArticle}
            />
          )}
        </div>
      </section>

      {createArticle && (
        <CreateArticle
          onHandleFormDataSubmitAction={handleFormDataSubmitAction}
        />
      )}

      {editArticle && (
        <EditArticleModal
          onHandleFormDataSubmitAction={handleEditArticleForm}
          articleData={activeArticle}
        />
      )}

      {deletearticle && (
        <DeleteArticleModal
          setDeleteArticle={setDeleteArticle}
          onDeactivateArticle={handleDeleteArticle}
          descriptionText="Are you sure you want to delete this article? This action cannot be undone."
        />
      )}
    </>
  );
};

export default ManageArticle;