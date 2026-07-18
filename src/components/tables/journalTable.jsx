import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useContext } from "react";
import { ArticleContext } from "../../context/useContext";
import { HiOutlinePencilSquare, HiOutlineTrash } from "react-icons/hi2";
import preplogo from "../../assets/images/absuLogo.png";

const JournalTable = ({ onActivateId }) => {
  const { openModal, openMyEditJournalModal, state } = useContext(ArticleContext);
  const journalArray = state.allJournals;

  const handleDeleteAction = (data) => {
    onActivateId(data);
    openModal();
  };

  const handleEditAction = (data) => {
    onActivateId(data); // passes the full object so ManageJournal can prefill
    openMyEditJournalModal();
  };

  /* ── Cell renderers ── */
  const SerialTemplate = (_, options) => (
    <span className="text-xs font-semibold text-gray-400">
      {String(options.rowIndex + 1).padStart(2, "0")}
    </span>
  );

  const NameTemplate = (data) => (
    <div>
      <p className="text-sm font-semibold text-gray-800 leading-snug">
        {data?.name}
      </p>
      {data?.description ? (
        <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
          {data.description}
        </p>
      ) : (
        <p className="text-xs text-gray-300 mt-0.5 italic">No description</p>
      )}
    </div>
  );

  const DateTemplate = (data) => {
    const formatted = data?.publishedDate
      ? new Date(data.publishedDate).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "—";
    return <span className="text-sm text-gray-500">{formatted}</span>;
  };

  const StatusTemplate = (data) => (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
        data?.active
          ? "bg-emerald-50 text-emerald-600"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          data?.active ? "bg-emerald-500" : "bg-gray-300"
        }`}
      />
      {data?.active ? "Active" : "Inactive"}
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

  if (state?.loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <img
          src={preplogo}
          alt="Loading..."
          className="w-16 h-auto animate-pulse opacity-50"
        />
        <p className="text-sm text-gray-400 animate-pulse">Loading journals…</p>
      </div>
    );
  }

  if (!journalArray?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="h-14 w-14 rounded-2xl bg-gray-100 flex items-center justify-center">
          <HiOutlineTrash className="text-gray-300 text-2xl" />
        </div>
        <p className="text-gray-400 text-sm">No journals yet. Create one above.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <DataTable
        value={journalArray}
        paginator
        rows={10}
        tableStyle={{ minWidth: "42rem" }}
        rowClassName={() => "border-b border-gray-50 hover:bg-gray-50/60 transition-colors"}
        paginatorClassName="border-t border-gray-100 px-4 py-3 text-sm text-gray-500"
      >
        <Column
          header="S/N"
          body={SerialTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "60px" }}
        />
        <Column
          header="Journal"
          body={NameTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "200px" }}
        />
        <Column
          header="Published"
          body={DateTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "160px" }}
        />
        <Column
          header="Status"
          body={StatusTemplate}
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

export default JournalTable;