import { useState, useContext } from "react";
import { toast } from "react-toastify";
import Endpoint from "../utilities/endpoints";
import { AdminTable } from "../components/tables";
import { ArticleContext } from "../context/useContext";
import { CreateNewAdmin, DeleteAdminModal } from "../components/modals";
import { FaUserFriends } from "react-icons/fa";
import { HiOutlinePlusCircle } from "react-icons/hi2";

const ManageAdmin = () => {
  const [createAdmin, setCreateAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeAdmin, setActiveAdmin] = useState(null);
  const { deleteAdminModal, state } = useContext(ArticleContext);

  const createNewAdmin = async (formData) => {
    try {
      setLoading(true);
      const response = await Endpoint.activateCreateAdmin(formData);
      if (response?.data?.authToken) {
        setLoading(false);
        toast.success("Admin user created successfully");
        setCreateAdmin(false);
        // getAllAdmins(); — uncomment once endpoint is wired up
      } else {
        setLoading(false);
        toast.error(
          response?.data?.message ||
            "An error occurred while creating admin, please try again later"
        );
      }
    } catch (err) {
      setLoading(false);
      console.error("Error creating admin", err);
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  // Uncomment when delete endpoint is available:
  // const handleDeleteAdmin = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await Endpoint.deleteAdmin(activeAdmin?.id);
  //     toast.success(response?.data?.message || "Admin deleted successfully.");
  //     getAllAdminUsers();
  //     closeDeleteAdminModal();
  //     setLoading(false);
  //   } catch (error) {
  //     setLoading(false);
  //     toast.error(error?.data?.message || "Something went wrong, try again");
  //     console.error("Error deleting admin:", error);
  //   }
  // };

  return (
    <>
      <section className="w-full">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#1C2B46]/10 flex items-center justify-center">
              <FaUserFriends className="text-[#1C2B46] text-lg" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg leading-tight">
                Manage Admins
              </h4>
              <p className="text-gray-400 text-xs mt-0.5">
                {state?.allAdminUsers?.length ?? 0} admin
                {state?.allAdminUsers?.length !== 1 ? "s" : ""} registered
              </p>
            </div>
          </div>

          <button
            onClick={() => setCreateAdmin(true)}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] rounded-xl transition-colors shadow-md shadow-[#1C2B46]/20"
          >
            <HiOutlinePlusCircle className="text-lg" />
            Add Admin
          </button>
        </div>

        {/* Table card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <AdminTable onActivateAdmin={setActiveAdmin} />
        </div>
      </section>

      {createAdmin && (
        <CreateNewAdmin
          loading={loading}
          createNewAdmin={createNewAdmin}
          setCreateAdmin={setCreateAdmin}
        />
      )}

      {deleteAdminModal && (
        <DeleteAdminModal
          adminData={activeAdmin}
          descriptionText={`Are you sure you want to delete ${activeAdmin?.firstname ?? "this admin"}? This action cannot be undone.`}
          // onDeactivateAdmin={handleDeleteAdmin}  ← uncomment when endpoint is ready
        />
      )}
    </>
  );
};

export default ManageAdmin;