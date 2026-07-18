import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useContext, useState } from "react";
import { ArticleContext } from "../../context/useContext";
import { HiOutlinePaperAirplane } from "react-icons/hi2";
import { toast } from "react-toastify";
import Endpoint from "../../utilities/endpoints";
import preplogo from "../../assets/images/absuLogo.png";

const PaymentTable = ({ searchQuery }) => {
  const { state, loading } = useContext(ArticleContext);
  const paymentHistory = state.allPaymentHistory;

  // Track which row is currently sending so we can show a per-row spinner
  const [resendingId, setResendingId] = useState(null);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Filter by email
  const dataQuery =
    searchQuery && paymentHistory
      ? paymentHistory.filter((p) =>
          p.email?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : paymentHistory ?? [];

  const handleResend = async (data) => {
    try {
      setResendingId(data?.articleId + data?.email); // unique key per row
      const response = await Endpoint.resendArticle({
        articleId: data?.articleId,
        email: data?.email,
      });
      if (response?.data?.success === true) {
        toast.success("Article resent successfully");
      } else {
        toast.error("Failed to resend article, please try again");
      }
    } catch (err) {
      console.error("Error resending article:", err);
      toast.error(err?.data?.message || "Something went wrong");
    } finally {
      setResendingId(null);
    }
  };

  /* ── Cell renderers ── */
  const SerialTemplate = (_, options) => (
    <span className="text-xs font-semibold text-gray-400">
      {String(options.rowIndex + 1).padStart(2, "0")}
    </span>
  );

  const EmailTemplate = (data) => (
    <div>
      <p className="text-sm font-semibold text-gray-800">{data?.email}</p>
      {data?.articleName && (
        <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
          {data.articleName}
        </p>
      )}
    </div>
  );

  const DateTemplate = (data) => (
    <span className="text-sm text-gray-500">
      {data?.transactionDate ? formatDate(data.transactionDate) : "—"}
    </span>
  );

  const StatusTemplate = (data) => {
    const status = data?.status;
    const map = {
      Successful: { bg: "bg-emerald-50", text: "text-emerald-600", dot: "bg-emerald-500", label: "Successful" },
      pending:    { bg: "bg-amber-50",   text: "text-amber-600",   dot: "bg-amber-400",   label: "Pending" },
      Failed:     { bg: "bg-red-50",     text: "text-red-500",     dot: "bg-red-500",     label: "Failed" },
    };
    const style = map[status] ?? { bg: "bg-gray-100", text: "text-gray-400", dot: "bg-gray-300", label: "Unknown" };

    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${style.bg} ${style.text}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
        {style.label}
      </span>
    );
  };

  const ActionTemplate = (data) => {
    const rowKey = data?.articleId + data?.email;
    const isSending = resendingId === rowKey;

    return (
      <button
        onClick={() => handleResend(data)}
        disabled={isSending}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1C2B46] bg-[#1C2B46]/8 hover:bg-[#1C2B46]/15 disabled:opacity-50 transition-colors"
      >
        {isSending ? (
          <>
            <div className="h-3.5 w-3.5 border-2 border-[#1C2B46] border-t-transparent rounded-full animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <HiOutlinePaperAirplane className="text-base" />
            Resend
          </>
        )}
      </button>
    );
  };

  const headerStyle = {
    fontSize: "11px",
    fontWeight: "700",
    color: "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    backgroundColor: "#F9FAFB",
    padding: "12px 16px",
  };

  const colStyle = { padding: "14px 16px" };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <img
          src={preplogo}
          alt="Loading..."
          className="w-16 h-auto animate-pulse opacity-50"
        />
        <p className="text-sm text-gray-400 animate-pulse">Loading payments…</p>
      </div>
    );
  }

  if (!dataQuery?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="h-14 w-14 rounded-2xl bg-gray-100 flex items-center justify-center">
          <HiOutlinePaperAirplane className="text-gray-300 text-2xl" />
        </div>
        <p className="text-gray-400 text-sm">
          {searchQuery ? "No results match your search." : "No payment records found."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <DataTable
        value={dataQuery}
        paginator
        rows={10}
        tableStyle={{ minWidth: "36rem" }}
        rowClassName={() =>
          "border-b border-gray-50 hover:bg-gray-50/60 transition-colors"
        }
        paginatorClassName="border-t border-gray-100 px-4 py-3 text-sm text-gray-500"
      >
        <Column
          header="S/N"
          body={SerialTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "60px" }}
        />
        <Column
          header="Email / Article"
          body={EmailTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "200px" }}
        />
        <Column
          header="Date"
          body={DateTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "150px" }}
        />
        <Column
          header="Status"
          body={StatusTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "130px" }}
        />
        <Column
          header="Action"
          body={ActionTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "130px" }}
        />
      </DataTable>
    </div>
  );
};

export default PaymentTable;