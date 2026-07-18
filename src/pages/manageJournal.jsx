import { toast } from "react-toastify";
import Endpoint from "../utilities/endpoints";
import { JournalTable } from "../components/tables";
import { useState, useContext } from "react";
import { ArticleContext } from "../context/useContext";
import { TfiReceipt } from "react-icons/tfi";
import { HiOutlinePlusCircle } from "react-icons/hi2";
import {
  CreateJournalModal,
  DeleteJournalModal,
  EditJournalModal,
} from "../components/modals";

const ManageJournal = () => {
  const [activeId, setActiveId] = useState(0);
  const [activeJournal, setActiveJournal] = useState(null); // holds full journal object for prefill
  const [createJournal, setCreateJournal] = useState(false);

  const {
    dispatch,
    state,
    closeModal,
    getAllJournals,
    openDeleteModal,
    setLoading,
    closeMyEditJournalModal,
    openEditJournalModal,
  } = useContext(ArticleContext);

  const updateActiveId = (journal) => {
    setActiveId(journal?.id);
    setActiveJournal(journal); // store full object so edit modal can prefill
  };

  const addNewJournal = async (formData) => {
    try {
      setLoading(true);
      const response = await Endpoint.createJournal(formData);
      if (response?.data === true) {
        setLoading(false);
        setCreateJournal(false);
        toast.success("Journal created successfully");
        getAllJournals();
      } else {
        setLoading(false);
        toast.error(
          response?.data?.message ||
            "An error occurred while creating journal, please try again later"
        );
      }
    } catch (err) {
      setLoading(false);
      console.error("Error creating journal", err);
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  const handleDeleteJournal = async () => {
    try {
      setLoading(true);
      const response = await Endpoint.deleteJournal(activeId);
      toast.success(response?.data?.message || "Journal deleted successfully.");
      getAllJournals();
      closeModal();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error?.data?.message || "Something went wrong, try again");
      console.error("Error deleting journal:", error);
    }
  };

  const handleEditJournal = async (formData) => {
    try {
      setLoading(true);
      const updateResponse = await Endpoint.updateJournal(activeId, formData);
      if (updateResponse?.data === true) {
        toast.success(updateResponse?.data?.message || "Journal updated successfully");
        getAllJournals();
        closeMyEditJournalModal();
      } else {
        toast.error(updateResponse?.data?.message || "Update failed, try again");
      }
      setLoading(false);
    } catch (err) {
      setLoading(false);
      toast.error(err?.data?.message || "Something went wrong");
      console.error("Error editing journal:", err);
    }
  };

  return (
    <>
      <section className="w-full">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#1C2B46]/10 flex items-center justify-center">
              <TfiReceipt className="text-[#1C2B46] text-lg" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg leading-tight">
                Manage Journals
              </h4>
              <p className="text-gray-400 text-xs mt-0.5">
                {state?.allJournals?.length ?? 0} journal
                {state?.allJournals?.length !== 1 ? "s" : ""} total
              </p>
            </div>
          </div>

          <button
            onClick={() => setCreateJournal(true)}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] rounded-xl transition-colors shadow-md shadow-[#1C2B46]/20"
          >
            <HiOutlinePlusCircle className="text-lg" />
            Add Journal
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <JournalTable onActivateId={updateActiveId} />
        </div>
      </section>

      {createJournal && (
        <CreateJournalModal
          addNewJournal={addNewJournal}
          setCreateJournal={setCreateJournal}
        />
      )}

      {openDeleteModal && (
        <DeleteJournalModal
          descriptionText="Are you sure you want to delete this journal? This action cannot be undone."
          onDeactivateJournal={handleDeleteJournal}
        />
      )}

      {openEditJournalModal && (
        <EditJournalModal
          onEditJournal={handleEditJournal}
          journalData={activeJournal}
        />
      )}
    </>
  );
};

export default ManageJournal;