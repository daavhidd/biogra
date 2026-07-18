import { Column } from "primereact/column";
import { useContext } from "react";
import { DataTable } from "primereact/datatable";
import { ArticleContext } from "../../context/useContext";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";
import preplogo from "../../assets/images/absuLogo.png";

const ArticleTable = ({ setDeleteArticle, onUpdateActiveId }) => {
  const { openEditArticleModal, articlesByJournalId, loading } =
    useContext(ArticleContext);

  const handleDeleteAction = (data) => {
    onUpdateActiveId(data);
    setDeleteArticle(true);
  };

  const handleEditAction = (data) => {
    onUpdateActiveId(data);
    openEditArticleModal();
  };

  /* ── Cell renderers ── */
  const SerialTemplate = (_, options) => (
    <span className="text-xs font-semibold text-gray-400">
      {String(options.rowIndex + 1).padStart(2, "0")}
    </span>
  );

  const TitleTemplate = (data) => (
    <div>
      <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">
        {data?.title}
      </p>
      <p className="text-xs text-gray-400 mt-1">
        DOI: <span className="font-mono">{data?.doi || "—"}</span>
      </p>
    </div>
  );

  const AuthorsTemplate = (data) => (
    <p className="text-sm text-gray-600 line-clamp-2">{data?.authors}</p>
  );

  const AmountTemplate = (data) => (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
        data?.amount === 0
          ? "bg-emerald-50 text-emerald-600"
          : "bg-amber-50 text-amber-600"
      }`}
    >
      {data?.amount === 0 ? "Free" : `₦${Number(data.amount).toLocaleString()}`}
    </span>
  );

  const ActionTemplate = (data) => (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleEditAction(data)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1C2B46] bg-[#1C2B46]/8 hover:bg-[#1C2B46]/15 transition-colors"
      >
        <HiOutlinePencilSquare className="text-base" />
        Edit
      </button>
      <button
        onClick={() => handleDeleteAction(data)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
      >
        <HiOutlineTrash className="text-base" />
        Delete
      </button>
    </div>
  );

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
        <p className="text-sm text-gray-400 animate-pulse">Loading articles…</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <DataTable
        value={articlesByJournalId}
        paginator
        rows={10}
        tableStyle={{ minWidth: "48rem" }}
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
          header="Title"
          body={TitleTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "220px" }}
        />
        <Column
          header="Authors"
          body={AuthorsTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "160px" }}
        />
        <Column
          header="Price"
          body={AmountTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "110px" }}
        />
        <Column
          header="Actions"
          body={ActionTemplate}
          headerStyle={{ ...headerStyle, textAlign: "center" }}
          style={{ ...colStyle, width: "180px" }}
        />
      </DataTable>
    </div>
  );
};

export default ArticleTable;