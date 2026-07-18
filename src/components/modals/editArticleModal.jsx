import * as Yup from "yup";
import { useContext, useEffect, useState, useRef } from "react";
import { Formik, Field } from "formik";
import { toast } from "react-toastify";
import { MdClose } from "react-icons/md";
import { BsImage } from "react-icons/bs";
import { HiOutlineDocumentArrowUp, HiOutlineDocumentCheck } from "react-icons/hi2";
import { LoadingSpinner } from "../../components";
import { InputSelect } from "../index";
import { ArticleContext } from "../../context/useContext";

const FieldWrap = ({ label, error, touched, required, children }) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className="text-xs font-semibold uppercase tracking-widest text-gray-400">
      {label}
      {required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    {children}
    {error && touched && <p className="text-xs text-red-400">{error}</p>}
  </div>
);

const inputCls = (hasError) =>
  `w-full px-4 py-3 rounded-xl text-sm bg-gray-50 border transition-all duration-200 outline-none
  ${
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100"
      : "border-gray-200 focus:border-[#1C2B46] focus:ring-2 focus:ring-[#1C2B46]/10"
  }`;

const fetchExistingFile = async (filePath) => {
  if (!filePath) return null;
  try {
    const baseUrl = process.env.REACT_APP_API_BASE_URL || "";
    const url = `${baseUrl}${filePath}`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    const filename = filePath.split("/").pop() || "article.pdf";
    return new File([blob], filename, { type: "application/pdf" });
  } catch {
    return null;
  }
};

const validationSchema = Yup.object().shape({
  title:       Yup.string().required("Title is required"),
  authors:     Yup.string().required("Authors field is required"),
  pageNumber: Yup.string().required("Page number is required"),
  abstract:    Yup.string().required("Abstract is required"),
  keywords:    Yup.string().required("Keywords are required"),
  DOI:         Yup.string().required("DOI is required"),
  journalId:   Yup.number()
    .min(1, "Please select a journal")
    .required("Please select a journal"),
  amount:      Yup.number()
    .typeError("Amount must be a number")
    .min(0, "Amount cannot be negative")
    .notRequired(),
  articleFile: Yup.mixed().nullable().notRequired(),
});

/**
 * @param {Object} props
 * @param {Function} props.onHandleFormDataSubmitAction
 * @param {Object}  props.articleData  - existing article for prefill
 */
const EditArticleModal = ({ onHandleFormDataSubmitAction, articleData }) => {
  const { closeEditArticleModal, state, loading } = useContext(ArticleContext);
  const journalArray = state.allJournals;

  const [existingFile, setExistingFile] = useState(null);
  const [fetchingFile, setFetchingFile] = useState(false);

  // Ref to Formik's setFieldValue so we can call it from the useEffect below
  // without it being a dependency that causes infinite loops
  const setFieldValueRef = useRef(null);

  // Fetch the existing PDF blob when the modal opens
  useEffect(() => {
    if (!articleData?.articleFile) return;
    setFetchingFile(true);
    fetchExistingFile(articleData.articleFile).then((file) => {
      setExistingFile(file);
      setFetchingFile(false);
    });
  }, [articleData?.articleFile]);

  // Once the blob is ready, inject it into Formik
  useEffect(() => {
    if (existingFile && setFieldValueRef.current) {
      setFieldValueRef.current("articleFile", existingFile);
    }
  }, [existingFile]);

  const initialValues = {
    title:       articleData?.title      ?? "",
    authors:     articleData?.authors    ?? "",
    pageNumber:  articleData?.pageNumber ?? "",
    abstract:    articleData?.abstract   ?? "",
    keywords:    articleData?.keywords   ?? "",
    DOI:         articleData?.doi        ?? "",
    journalId:   articleData?.journalId  ?? 0,
    amount:      articleData?.amount     ?? 0,
    articleFile: null,
  };

  const handleFileChange = (event, setFieldValue) => {
    const file = event.target.files[0];
    if (!file) return;
    setFieldValue("articleFile", file);
  };

  const handleSubmit = (values, setTouched) => {
    if (!validationSchema.isValidSync(values)) {
      setTouched(
        Object.keys(validationSchema.fields).reduce(
          (acc, key) => ({ ...acc, [key]: true }),
          {}
        )
      );
      toast.error("Please fill out the fields correctly");
      return;
    }

    const fileToSend = values.articleFile ?? existingFile;
    if (!fileToSend) {
      toast.error("Article PDF is required");
      return;
    }

    const formData = new FormData();
    formData.append("Title", values.title);
    formData.append("Authors", values.authors);
    formData.append("PageNumber", values.pageNumber);
    formData.append("Abstract", values.abstract);
    formData.append("Keywords", values.keywords);
    formData.append("DOI", values.DOI);
    formData.append("JournalId", values.journalId);
    formData.append("Amount", values.amount || 0);
    formData.append("Description", "desc");
    formData.append("ArticleFile", fileToSend);
    onHandleFormDataSubmitAction(formData);
  };

  return (
    <Formik
      onSubmit={() => {}}
      initialValues={initialValues}
      validationSchema={validationSchema}
      enableReinitialize
    >
      {({ values, setFieldValue, errors, touched, isValid, setTouched }) => {
        // Store setFieldValue in a ref so our top-level useEffect can access it
        setFieldValueRef.current = setFieldValue;

        const displayFile = values.articleFile;
        const isExistingFile = displayFile && displayFile === existingFile;

        return (
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center p-4"
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.75)",
              backdropFilter: "blur(4px)",
            }}
            onClick={closeEditArticleModal}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="zoomsin bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh]"
            >
              {/* Header */}
              <div className="bg-[#1C2B46] px-6 py-5 flex items-center justify-between rounded-t-2xl flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
                    <BsImage className="text-[#C4A35A] text-lg" />
                  </div>
                  <div>
                    <h2 className="text-white font-semibold text-base leading-tight">
                      Edit Article
                    </h2>
                    <p className="text-white/50 text-xs mt-0.5 max-w-xs truncate">
                      Update article details
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeEditArticleModal}
                  className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <MdClose className="text-lg" />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="overflow-y-auto flex-1 px-6 py-6 flex flex-col gap-5">

                {/* Row 1 — Title + Authors */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrap label="Title" error={errors.title} touched={touched.title} required>
                    <Field
                      type="text"
                      name="title"
                      placeholder="Enter article title"
                      className={inputCls(errors.title && touched.title)}
                      value={values.title}
                      onChange={(e) => setFieldValue("title", e.target.value)}
                    />
                  </FieldWrap>

                  <FieldWrap label="Authors" error={errors.authors} touched={touched.authors} required>
                    <Field
                      type="text"
                      name="authors"
                      placeholder="e.g. John Doe, Jane Smith"
                      className={inputCls(errors.authors && touched.authors)}
                      value={values.authors}
                      onChange={(e) => setFieldValue("authors", e.target.value)}
                    />
                  </FieldWrap>
                </div>

                {/* Row 2 — Abstract + Page Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrap label="Abstract" error={errors.abstract} touched={touched.abstract} required>
                    <textarea
                      rows={4}
                      placeholder="Enter article abstract"
                      value={values.abstract}
                      onChange={(e) => setFieldValue("abstract", e.target.value)}
                      className={`${inputCls(errors.abstract && touched.abstract)} resize-none`}
                    />
                  </FieldWrap>

                  <FieldWrap label="Page Number" error={errors.pageNumber} touched={touched.pageNumber} required>
                    <Field
                      type="text"
                      name="pageNumber"
                      placeholder="e.g. 12"
                      className={inputCls(errors.pageNumber && touched.pageNumber)}
                      value={values.pageNumber}
                      onChange={(e) => setFieldValue("pageNumber", e.target.value)}
                    />
                  </FieldWrap>
                </div>

                {/* Row 3 — Keywords + DOI */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrap label="Keywords" error={errors.keywords} touched={touched.keywords} required>
                    <Field
                      type="text"
                      name="keywords"
                      placeholder="e.g. AI, Machine Learning"
                      className={inputCls(errors.keywords && touched.keywords)}
                      value={values.keywords}
                      onChange={(e) => setFieldValue("keywords", e.target.value)}
                    />
                  </FieldWrap>

                  <FieldWrap label="DOI" error={errors.DOI} touched={touched.DOI} required>
                    <Field
                      type="text"
                      name="DOI"
                      placeholder="e.g. 10.4314/ujah.v25i1.5"
                      className={inputCls(errors.DOI && touched.DOI)}
                      value={values.DOI}
                      onChange={(e) => setFieldValue("DOI", e.target.value)}
                    />
                  </FieldWrap>
                </div>

                {/* Row 4 — Journal + Price */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FieldWrap label="Journal" error={errors.journalId} touched={touched.journalId} required>
                    <InputSelect
                      options={journalArray.map((j) => ({ value: j.id, label: j.name }))}
                      value={values.journalId}
                      onChange={(e) => setFieldValue("journalId", e.target.value)}
                      defaultOptionText="Select Journal"
                    />
                  </FieldWrap>

                  <FieldWrap
                    label="Price (leave 0 for free)"
                    error={errors.amount}
                    touched={touched.amount}
                  >
                    <Field
                      type="number"
                      name="amount"
                      placeholder="0"
                      min="0"
                      className={inputCls(errors.amount && touched.amount)}
                      value={values.amount}
                      onChange={(e) => setFieldValue("amount", e.target.value)}
                    />
                  </FieldWrap>
                </div>

                {/* File upload */}
                <FieldWrap label="Article PDF" error={errors.articleFile} touched={touched.articleFile} required>
                  {fetchingFile ? (
                    <div className="flex items-center gap-3 w-full rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 py-6 px-4 justify-center">
                      <div className="animate-spin h-5 w-5 border-2 border-[#1C2B46] border-t-transparent rounded-full" />
                      <p className="text-sm text-gray-400">Loading existing file…</p>
                    </div>
                  ) : (
                    <label
                      className={`flex flex-col items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed cursor-pointer transition-all py-6 px-4
                      ${
                        errors.articleFile && touched.articleFile
                          ? "border-red-300 bg-red-50"
                          : displayFile
                          ? isExistingFile
                            ? "border-blue-300 bg-blue-50"
                            : "border-emerald-300 bg-emerald-50"
                          : "border-gray-200 bg-gray-50 hover:border-[#1C2B46]/40 hover:bg-[#1C2B46]/5"
                      }`}
                    >
                      {displayFile ? (
                        <HiOutlineDocumentCheck
                          className={`text-2xl ${isExistingFile ? "text-blue-500" : "text-emerald-500"}`}
                        />
                      ) : (
                        <HiOutlineDocumentArrowUp className="text-2xl text-gray-400" />
                      )}

                      <p className="text-sm text-gray-600 text-center font-medium">
                        {displayFile
                          ? isExistingFile
                            ? `Existing: ${displayFile.name}`
                            : `New file: ${displayFile.name}`
                          : "Click to upload a PDF"}
                      </p>

                      {isExistingFile && (
                        <p className="text-xs text-blue-400 text-center">
                          Click to replace with a different file
                        </p>
                      )}

                      <p className="text-xs text-gray-400">PDF files only</p>

                      <input
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => handleFileChange(e, setFieldValue)}
                      />
                    </label>
                  )}
                </FieldWrap>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-3 flex-shrink-0">
                <button
                  onClick={closeEditArticleModal}
                  className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  disabled={loading || fetchingFile}
                  onClick={() => handleSubmit(values, setTouched)}
                  className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#1C2B46]/20"
                >
                  {loading
                    ? <LoadingSpinner />
                    : fetchingFile
                    ? "Loading file…"
                    : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        );
      }}
    </Formik>
  );
};

export default EditArticleModal;