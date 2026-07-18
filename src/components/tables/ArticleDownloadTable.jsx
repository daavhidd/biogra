import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import preplogo from "../../assets/images/absuLogo.png";

const ArticleDownloadTable = ({ data, loading }) => {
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

  const SerialTemplate = (_, options) => (
    <span className="text-xs font-semibold text-gray-400">
      {String(options.rowIndex + 1).padStart(2, "0")}
    </span>
  );

  const TitleTemplate = (row) => (
    <div>
      <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">
        {row?.title}
      </p>
      <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{row?.authors}</p>
    </div>
  );

  const JournalTemplate = (row) => (
    <span className="text-sm text-gray-500">{row?.journalTitle ?? "—"}</span>
  );

  const DownloadTemplate = (row) => (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
        row?.downloadCount > 0
          ? "bg-[#1C2B46]/10 text-[#1C2B46]"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      {row?.downloadCount ?? 0}
    </span>
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4">
        <img
          src={preplogo}
          alt="Loading..."
          className="w-14 h-auto animate-pulse opacity-50"
        />
        <p className="text-sm text-gray-400 animate-pulse">Loading stats…</p>
      </div>
    );
  }

  if (!data?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-2">
        <p className="text-gray-400 text-sm">No article data available.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <DataTable
        value={data}
        paginator
        rows={8}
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
          header="Article"
          body={TitleTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "220px" }}
        />
        <Column
          header="Journal"
          body={JournalTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "160px" }}
        />
        <Column
          header="Downloads"
          body={DownloadTemplate}
          headerStyle={{ ...headerStyle, textAlign: "center" }}
          style={{ ...colStyle, width: "110px", textAlign: "center" }}
        />
      </DataTable>
    </div>
  );
};

export default ArticleDownloadTable;