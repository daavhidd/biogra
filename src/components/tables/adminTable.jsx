import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useContext } from "react";
import { ArticleContext } from "../../context/useContext";
import { HiOutlineTrash } from "react-icons/hi2";
import preplogo from "../../assets/images/absuLogo.png";

const AdminTable = ({ onActivateAdmin }) => {
  const { opendeleteAdminModal, state, loading } = useContext(ArticleContext);
  const adminUsers = state.allAdminUsers;

  const handleDeleteAction = (data) => {
    onActivateAdmin(data);
    opendeleteAdminModal();
  };

  const formatDate = (isoDate) => {
    if (!isoDate || isoDate.startsWith("0001")) return "Never";
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  /* ── Cell renderers ── */
  const SerialTemplate = (_, options) => (
    <span className="text-xs font-semibold text-gray-400">
      {String(options.rowIndex + 1).padStart(2, "0")}
    </span>
  );

  const NameTemplate = (data) => (
    <div className="flex items-center gap-3">
      {/* Avatar initials */}
      <div className="h-8 w-8 rounded-full bg-[#1C2B46]/10 flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-bold text-[#1C2B46]">
          {(data?.firstname?.[0] ?? "") + (data?.lastName?.[0] ?? "")}
        </span>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-800 leading-tight">
          {data?.firstname} {data?.lastName}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">@{data?.username}</p>
      </div>
    </div>
  );

  const EmailTemplate = (data) => (
    <span className="text-sm text-gray-600">{data?.email}</span>
  );

  const RoleTemplate = (data) => {
    // roleId 1 = super admin, 2 = admin (based on response)
    const isSuper = data?.roleId === 1;
    return (
      <span
        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
          isSuper
            ? "bg-[#1C2B46]/10 text-[#1C2B46]"
            : "bg-gray-100 text-gray-500"
        }`}
      >
        {isSuper ? "Super Admin" : "Admin"}
      </span>
    );
  };

  const LastLoginTemplate = (data) => (
    <span className="text-sm text-gray-500">{formatDate(data?.lastLogin)}</span>
  );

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
    <button
      onClick={() => handleDeleteAction(data)}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
    >
      <HiOutlineTrash className="text-base" />
      Delete
    </button>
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
        <p className="text-sm text-gray-400 animate-pulse">Loading admins…</p>
      </div>
    );
  }

  if (!adminUsers?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="h-14 w-14 rounded-2xl bg-gray-100 flex items-center justify-center">
          <HiOutlineTrash className="text-gray-300 text-2xl" />
        </div>
        <p className="text-gray-400 text-sm">No admin users found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <DataTable
        value={adminUsers}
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
          header="Name"
          body={NameTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "200px" }}
        />
        <Column
          header="Email"
          body={EmailTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, minWidth: "180px" }}
        />
        <Column
          header="Role"
          body={RoleTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "130px" }}
        />
        <Column
          header="Last Login"
          body={LastLoginTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "140px" }}
        />
        <Column
          header="Status"
          body={StatusTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "100px" }}
        />
        {/* <Column
          header="Action"
          body={ActionTemplate}
          headerStyle={headerStyle}
          style={{ ...colStyle, width: "110px" }}
        /> */}
      </DataTable>
    </div>
  );
};

export default AdminTable;