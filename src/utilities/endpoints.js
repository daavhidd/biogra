import axios from "axios";
import { TOKEN_KEY, getUserToken } from "./auth";
import { toast } from "react-toastify";

const token = getUserToken();

let headers = {
  Accept: "application/json",
  "Content-Type": "application/json",
  Authorization: localStorage.getItem(TOKEN_KEY),
};

const formDataHeaders = {
  Accept: "application/json",
  "Content-Type": "multipart/form-data",
};

const Endpoint = {
  init: () => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    axios.defaults.baseURL = "https://journalb.lloydant.com/api";

    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (!error.response) {
          console.error("Network error: ", error);
          toast.error("Network error. Please check your internet connection.");
        } else if (
          error.response &&
          error.response.status === 401 &&
          error.response.config.url !== "/"
        ) {
          return;
        }
        return Promise.reject(error.response);
      }
    );
  },

  login: (data) => {
    return axios.post(`/Account/Login`, data, { headers });
  },
  fetchAllJournals: (data) => {
    return axios.get(`/Journals/GetAllJournals`, data, { headers });
  },
  createJournal: (data) => {
    return axios.post(`/Journals/create`, data, { headers });
  },
  deleteJournal: (journalId) => {
    return axios.post(`/Journals/delete/${journalId}`, { headers });
  },
  updateJournal: (journalId, data) => {
    return axios.post(`/Journals/update/${journalId}`, data, { headers });
  },
  activateCreateAdmin: (data) => {
    return axios.post(`/Account/Register`, data, { headers });
  },
  createArticle: (data) => {
    return axios.post(`/Articles/CreateArticle`, data, { formDataHeaders });
  },
  deleteArticle: (articleId) => {
    return axios.post(`/Articles/DeleteArticle?id=${articleId}`, { headers });
  },
  updateArticle: (articleId, data) => {
    return axios.post(`/Articles/UpdateArticle?id=${articleId}`, data, {
      formDataHeaders,
    });
  },
  getArticleById: (articleId) => {
    return axios.post(`/Articles/GetArticleById?id=${articleId}`, { headers });
  },
  fetchAllArticles: (data) => {
    return axios.get(`/Articles/GetAllArticles`, data, { headers });
  },
  getArticlesByJournalId: (journalId) => {
    return axios.post(`Articles/GetArticlesByJournalId?id=${journalId}`, {
      headers,
    });
  },
  fetchPricingList: (data) => {
    return axios.get(`/payments/GetPricingListAsync`, data, { headers });
  },
  downloadArticle: (data) => {
    return axios.post(`/payments/DownloadArticle`, data, { headers });
  },
  getTotalPublishedArticles: (data) => {
    return axios.get(`/Articles/GetTotalPublishedArticles`, data, { headers });
  },
  getTotalArticlesDownloaded: (data) => {
    return axios.get(`/Articles/GetTotalArticlesDownloaded`, data, { headers });
  },
  confirmPaymentReference: (refrenceId) => {
    return axios.get(`/payments/PaymentCallback?Reference=${refrenceId}`, { headers });
  },
  getPaymentHistory: (data) => {
    return axios.get(`/payments/GetPaymentHistoryAsync`, data, { headers });
  },
  fetchAllAdminUsers: (data) => {
    return axios.get(`/Account/GetAllAdmins`, data, { headers });
  },
  fetchAllPaymentHistory: (data) => {
    return axios.get(`/payments/GetPaymentHistoryAsync`, data, { headers });
  },
  resendArticle: (data) => {
    return axios.post(`/payments/ResendArticle`, data, { headers });
  },

  // ── Dashboard endpoints ──────────────────────────────────────────────────
  getBestSellingArticle: () => {
    return axios.get(`/Articles/GetBestSellingArticle`, { headers });
  },
  getArticlesWithDownloadCount: () => {
    return axios.get(`/Articles/GetArticlesWithDownloadCountAsync`, { headers });
  },
};

export default Endpoint;