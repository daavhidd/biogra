import { MdClose } from "react-icons/md";
import { TfiReceipt } from "react-icons/tfi";
import * as Yup from "yup";
import { Formik, Field } from "formik";
import { toast } from "react-toastify";
import { USER_KEY } from "../../utilities/auth";
import React, { useState, useEffect, useContext } from "react";
import LoadingSpinner from "./../loadingSpinner";
import { ArticleContext } from "../../context/useContext";

const InputField = ({ label, error, touched, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold uppercase tracking-widest text-gray-400">
      {label}
    </label>
    {children}
    {error && touched && (
      <p className="text-xs text-red-400 mt-0.5">{error}</p>
    )}
  </div>
);

/**
 * @param {Object} props
 * @param {Function} props.onEditJournal  - submit handler
 * @param {Object}  props.journalData     - existing journal to prefill { name, description }
 */
const EditJournalModal = ({ onEditJournal, journalData }) => {
  const [adminProfile, setAdminProfile] = useState([]);
  const { closeMyEditJournalModal, loading } = useContext(ArticleContext);

  useEffect(() => {
    const userData = localStorage.getItem(USER_KEY);
    if (userData) setAdminProfile(JSON.parse(userData));
  }, []);

  const initialValues = {
    name:        journalData?.name        ?? "",
    description: journalData?.description ?? "",
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Journal name is required"),
    description: Yup.string(),
  });

  const fieldClass = (hasError) =>
    `w-full px-4 py-3 rounded-xl text-sm bg-gray-50 border transition-all duration-200 outline-none
    ${hasError
      ? "border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100"
      : "border-gray-200 focus:border-[#1C2B46] focus:ring-2 focus:ring-[#1C2B46]/10"
    }`;

  return (
    <Formik
      onSubmit={() => {}}
      initialValues={initialValues}
      validationSchema={validationSchema}
      enableReinitialize
    >
      {({ values, setFieldValue, errors, touched, isValid }) => (
        /* Backdrop */
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(15, 23, 42, 0.7)", backdropFilter: "blur(4px)" }}
          onClick={closeMyEditJournalModal}
        >
          {/* Modal card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="zoomsin relative bg-white w-full max-w-[520px] rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header bar */}
            <div className="bg-[#1C2B46] px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <TfiReceipt className="text-[#C4A35A] text-lg" />
                </div>
                <div>
                  <h2 className="text-white font-semibold text-base leading-tight">
                    Edit Journal
                  </h2>
                  <p className="text-white/50 text-xs mt-0.5">
                    Update the journal details
                  </p>
                </div>
              </div>
              <button
                onClick={closeMyEditJournalModal}
                className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <MdClose className="text-lg" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 flex flex-col gap-5">
              <InputField
                label="Journal Name"
                error={errors.name}
                touched={touched.name}
              >
                <Field
                  type="text"
                  name="name"
                  placeholder="e.g. ABSU Journal of Engineering"
                  className={fieldClass(errors.name && touched.name)}
                  value={values.name}
                  onChange={(e) => setFieldValue("name", e.target.value)}
                />
              </InputField>

              <InputField
                label="Description"
                error={errors.description}
                touched={touched.description}
              >
                <Field
                  as="textarea"
                  name="description"
                  placeholder="Brief description of the journal (optional)"
                  rows={3}
                  className={`${fieldClass(errors.description && touched.description)} resize-none`}
                  value={values.description}
                  onChange={(e) => setFieldValue("description", e.target.value)}
                />
              </InputField>
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 flex items-center justify-between gap-3">
              <button
                onClick={closeMyEditJournalModal}
                className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (isValid) {
                    onEditJournal({
                      name: values.name,
                      description: values.description,
                      publishedDate: new Date().toISOString(),
                    });
                  } else {
                    toast.error("Please fill out the fields correctly");
                  }
                }}
                disabled={loading}
                className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#1C2B46]/20"
              >
                {loading ? <LoadingSpinner /> : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default EditJournalModal;