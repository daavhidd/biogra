import { toast } from "react-toastify";
import Endpoint from "../utilities/endpoints";
import React, { createContext, useReducer, useState, useEffect } from "react";

const ArticleContext = createContext();
const ArticleProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [loadingArticles, setLoadingArticles] = useState(false);
  const [editArticle, setEditArticle] = useState(false);
  const [createArticle, setCreateArticle] = useState(false);
  const [selectedJournalId, setSelectedJournalId] = useState(0);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteAdminModal, setDeleteAdminModal] = useState(false);
  const [articlesByJournalId, setArticlesByJournalId] = useState([]);
  const [openEditJournalModal, setOpenEditJournalModal] = useState(false);
  const [loadingPurchase, setLoadingPurchase] = useState(false);
  const [activatePaymentMethod, setActivePaymentMethod] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState([]);

  const openEditArticleModal = () => {
    setEditArticle(true);
  };

  const closeEditArticleModal = () => {
    setEditArticle(false);
  };

  const opendeleteAdminModal = () => {
    setDeleteAdminModal(true);
  };

  const closeDeleteAdminModal = () => {
    setDeleteAdminModal(false);
  };

  const closeArticle = () => {
    setCreateArticle(false);
  };

  const openArticle = () => {
    setCreateArticle(true);
  };

  const openModal = () => {
    setOpenDeleteModal(true);
  };

  const closeModal = () => {
    setOpenDeleteModal(false);
  };

  const openMyEditJournalModal = () => {
    setOpenEditJournalModal(true);
  };

  const closeMyEditJournalModal = () => {
    setOpenEditJournalModal(false);
  };

  const initialState = {
    allArticles: [],
    allJournals: [],
    allAdminUsers: [],
    allPricingList: [],
    allPaymentHistory: [],
    allPublishedArticle: [],
    allDownloadedArticle: [],
  };

  const GET_ALL_JOURNALS = "GET_ALL_JOURNALS";
  const GET_ALL_ARTICLES = "GET_ALL_ARTICLES";
  const GET_PRICING_LIST = "GET_PRICING_LIST";
  const GET_ALL_ADMIN_USERS = "GET_ALL_ADMIN_USERS";
  const GET_ALL_PAYMENT_HISTORY = "GET_ALL_PAYMENT_HISTORY";
  const GETTOTALPUBLISHEDARTICLE = "GETTOTALPUBLISHEDARTICLE";
  const GETTOTALARTICLEDOWNLOADED = "GETTOTALARTICLEDOWNLOADED";

  const ArticleReducer = (state, action) => {
    switch (action.type) {
      case GET_ALL_ARTICLES:
        return {
          ...state,
          allArticles: action.payload,
        };
      case GET_ALL_JOURNALS:
        return {
          ...state,
          allJournals: action.payload,
        };
      case GET_PRICING_LIST:
        return {
          ...state,
          allPricingList: action.payload,
        };
      case GET_ALL_PAYMENT_HISTORY:
        return {
          ...state,
          allPaymentHistory: action.payload,
        };
      case GET_ALL_ADMIN_USERS:
        return {
          ...state,
          allAdminUsers: action.payload,
        };
      case GETTOTALPUBLISHEDARTICLE:
        return {
          ...state,
          allPublishedArticle: action.payload,
        };
      case GETTOTALARTICLEDOWNLOADED:
        return {
          ...state,
          allDownloadedArticle: action.payload,
        };
      default:
        return state;
    }
  };

  const getAllJournals = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.fetchAllJournals();
      dispatch({ type: GET_ALL_JOURNALS, payload: response?.data });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching journal data:", error);
    }
  };

  const getAllAdminUsers = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.fetchAllAdminUsers();
      dispatch({ type: GET_ALL_ADMIN_USERS, payload: response?.data });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching admin data:", error);
    }
  };

  const getAllPaymentHistory = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.fetchAllPaymentHistory();
      dispatch({
        type: GET_ALL_PAYMENT_HISTORY,
        payload: response?.data?.success,
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching payment data:", error);
    }
  };

  const getAllPricing = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.fetchPricingList();
      dispatch({ type: GET_PRICING_LIST, payload: response?.data });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching journal data:", error);
    }
  };

  const getAllArticles = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.fetchAllArticles();
      dispatch({ type: GET_ALL_ARTICLES, payload: response?.data });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching article data:", error);
    }
  };

  const fetchArticlesByJournalId = async (journalId) => {
    setLoadingArticles(true);
    try {
      const response = await Endpoint.getArticlesByJournalId(journalId);
      setArticlesByJournalId(response?.data || []); 
    } catch (error) {
      console.error("Error fetching articles by journal ID:", error);
    } finally {
      setLoadingArticles(false);
    }
  };


  const getPublishedArticles = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.getTotalPublishedArticles();
      dispatch({
        type: GETTOTALPUBLISHEDARTICLE,
        payload: response?.data?.totalPublishedArticles,
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching published article:", error);
    }
  };

  const getDownloadedArticle = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.getTotalArticlesDownloaded();
      dispatch({
        type: GETTOTALARTICLEDOWNLOADED,
        payload: response?.data?.totalArticlesSold,
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching published article:", error);
    }
  };

  const handlePurchaseFreeArticle = async (formData) => {
    try {
      setLoadingPurchase(true);
      const response = await Endpoint.downloadArticle(formData);
      if (response?.data?.success?.status === 200) {
        setLoadingPurchase(false);
        setActivePaymentMethod(false);
        toast.success(
          response?.data?.success?.message || "Article purchase successfull"
        );
      } else {
        toast.error(
          response?.data?.error ||
            "An error occurred while purchasing this article please try again later"
        );
      }
      setLoadingPurchase(false);
    } catch (err) {
      console.error("Error purchasing article", err);
      toast.error(err?.data?.message);
    }
  };

  const handlePurchasePremiumArticle = async (formData) => {
    try {
      setLoadingPurchase(true);
      const response = await Endpoint.downloadArticle(formData);
      if (response?.data?.success?.status === 200) {
        // window.open(response.data.success.data.authorizationUrl, "_blank");  Openns the url in a new tab
        window.location.href = response.data.success.data.authorizationUrl;
      } else {
        toast.error(
          response.data.error ||
            "An error occurred while purchasing this article please try again later"
        );
      }
      setLoadingPurchase(false);
    } catch (err) {
      console.error("Error purchasing article", err);
      toast.error(err?.data?.message);
    }
  };

  useEffect(() => {
    getAllJournals();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getAllArticles();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getAllPricing();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getPublishedArticles();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getAllPaymentHistory();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getDownloadedArticle();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getAllAdminUsers();
    // eslint-disable-next-line
  }, []);

  const [state, dispatch] = useReducer(ArticleReducer, initialState);

  return (
    <ArticleContext.Provider
      value={{
        state,
        dispatch,
        openModal,
        closeModal,
        createArticle,
        closeArticle,
        openArticle,
        getAllJournals,
        loading,
        setLoading,
        getAllArticles,
        fetchArticlesByJournalId,
        openDeleteModal,
        deleteAdminModal,
        openEditJournalModal,
        openMyEditJournalModal,
        closeMyEditJournalModal,
        opendeleteAdminModal,
        closeDeleteAdminModal,
        articlesByJournalId,
        setArticlesByJournalId,
        selectedJournalId,
        setSelectedJournalId,
        editArticle,
        openEditArticleModal,
        closeEditArticleModal,
        loadingPurchase,
        setLoadingPurchase,
        activatePaymentMethod,
        setActivePaymentMethod,
        handlePurchaseFreeArticle,
        handlePurchasePremiumArticle,
        selectedArticle,
        setSelectedArticle,
        loadingArticles,
      }}
    >
      {children}
    </ArticleContext.Provider>
  );
};

export { ArticleProvider, ArticleContext };
