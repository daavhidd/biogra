import { useContext } from "react";
import { MdClose } from "react-icons/md";
import { HiOutlineTrash } from "react-icons/hi2";
import { ArticleContext } from "../../context/useContext";

const DeleteAdminModal = ({ descriptionText, adminData, onDeactivateAdmin }) => {
  const { closeDeleteAdminModal } = useContext(ArticleContext);

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{
        backgroundColor: "rgba(15, 23, 42, 0.7)",
        backdropFilter: "blur(4px)",
      }}
      onClick={closeDeleteAdminModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="zoomsin bg-white w-full max-w-[420px] rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Close button */}
        <div className="flex justify-end px-5 pt-5">
          <button
            onClick={closeDeleteAdminModal}
            className="h-8 w-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
          >
            <MdClose className="text-lg" />
          </button>
        </div>

        {/* Icon + text */}
        <div className="flex flex-col items-center gap-4 px-8 pb-6 pt-2">
          {/* Avatar of admin being deleted */}
          <div className="relative">
            <div className="h-16 w-16 rounded-2xl bg-red-50 flex items-center justify-center">
              <HiOutlineTrash className="text-red-500 text-3xl" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-gray-900 font-semibold text-lg mb-1">
              Delete Admin
            </h3>
            {adminData && (
              <p className="text-[#1C2B46] font-semibold text-sm mb-2">
                {adminData.firstname} {adminData.lastName}
                <span className="text-gray-400 font-normal ml-1">
                  (@{adminData.username})
                </span>
              </p>
            )}
            <p className="text-gray-500 text-sm leading-relaxed">
              {descriptionText ||
                "Are you sure you want to delete this admin? This action cannot be undone."}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex items-center gap-3">
          <button
            onClick={closeDeleteAdminModal}
            className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              // onDeactivateAdmin?.();  ← uncomment when delete endpoint is ready
              closeDeleteAdminModal();
            }}
            className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center gap-2 shadow-md shadow-red-500/20"
          >
            Delete Admin
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAdminModal;