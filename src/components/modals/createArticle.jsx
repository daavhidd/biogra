import * as Yup from "yup";
import { useContext } from "react";
import { Formik, Field } from "formik";
import { MdClose } from "react-icons/md";
import { BsImage } from "react-icons/bs";
import { HiOutlineDocumentArrowUp } from "react-icons/hi2";
import { LoadingSpinner } from "../../components";
import { InputSelect } from "../index";
import { ArticleContext } from "../../context/useContext";

/* Reusable labelled field wrapper */
const FieldWrap = ({ label, error, touched, required, children }) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className="text-xs font-semibold uppercase tracking-widest text-gray-400">
      {label}
      {required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    {children}
    {error && touched && (
      <p className="text-xs text-red-400">{error}</p>
    )}
  </div>
);

const inputCls = (hasError) =>
  `w-full px-4 py-3 rounded-xl text-sm bg-gray-50 border transition-all duration-200 outline-none
  ${
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100"
      : "border-gray-200 focus:border-[#1C2B46] focus:ring-2 focus:ring-[#1C2B46]/10"
  }`;

const CreateArticle = ({ onHandleFormDataSubmitAction }) => {
  const { closeArticle, state, loading } = useContext(ArticleContext);
  const journalArray = state.allJournals;

  const handleFileChange = (event, setFieldValue) => {
    const file = event.target.files[0];
    if (!file) return;
    setFieldValue("articleFile", file);
  };

  const initialValues = {
    title: "",
    authors: "",
    pageNumber: "",
    abstract: "",
    keywords: "",
    DOI: "",
    journalId: 0,
    amount: 0,
    articleFile: null,
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    authors: Yup.string().required("Authors field is required"),
    pageNumber: Yup.string().required("Page number is required"),
    abstract: Yup.string().required("Abstract is required"),
    keywords: Yup.string().required("Keywords are required"),
    DOI: Yup.string().required("DOI is required"),
    journalId: Yup.number()
      .min(1, "Please select a journal")
      .required("Please select a journal"),
    amount: Yup.number()
      .typeError("Amount must be a number")
      .min(0, "Amount cannot be negative")
      .notRequired(),
    articleFile: Yup.mixed().required("PDF file is required"),
  });

  return (
    <Formik
      onSubmit={() => {}}
      initialValues={initialValues}
      validationSchema={validationSchema}
    >
      {({ values, setFieldValue, errors, touched, dirty, isValid, setTouched }) => (
        /* Full-screen backdrop */
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(4px)",
          }}
          onClick={closeArticle}
        >
          {/* Modal card — scrollable body */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="zoomsin bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Fixed header */}
            <div className="bg-[#1C2B46] px-6 py-5 flex items-center justify-between rounded-t-2xl flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <BsImage className="text-[#C4A35A] text-lg" />
                </div>
                <div>
                  <h2 className="text-white font-semibold text-base leading-tight">
                    Create New Article
                  </h2>
                  <p className="text-white/50 text-xs mt-0.5">
                    Fill in all required fields
                  </p>
                </div>
              </div>
              <button
                onClick={closeArticle}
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
                    placeholder="e.g. 12-67"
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
                <label
                  className={`flex flex-col items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed cursor-pointer transition-all py-6 px-4
                  ${
                    errors.articleFile && touched.articleFile
                      ? "border-red-300 bg-red-50"
                      : values.articleFile
                      ? "border-emerald-300 bg-emerald-50"
                      : "border-gray-200 bg-gray-50 hover:border-[#1C2B46]/40 hover:bg-[#1C2B46]/5"
                  }`}
                >
                  <HiOutlineDocumentArrowUp
                    className={`text-2xl ${
                      values.articleFile ? "text-emerald-500" : "text-gray-400"
                    }`}
                  />
                  <p className="text-sm text-gray-500 text-center">
                    {values.articleFile
                      ? values.articleFile.name
                      : "Click to upload PDF"}
                  </p>
                  <p className="text-xs text-gray-400">PDF files only</p>
                  <input
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, setFieldValue)}
                  />
                </label>
              </FieldWrap>
            </div>

            {/* Fixed footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-3 flex-shrink-0">
              <button
                onClick={closeArticle}
                className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                onClick={() => {
                  if (dirty && isValid) {
                    const formData = new FormData();
                    formData.append("Title", values.title);
                    formData.append("Authors", values.authors);
                    formData.append("PageNumber", values.pageNumber);
                    formData.append("Abstract", values.abstract);
                    formData.append("Keywords", values.keywords);
                    formData.append("ArticleFile", values.articleFile);
                    formData.append("DOI", values.DOI);
                    formData.append("JournalId", values.journalId);
                    formData.append("Amount", values.amount || 0);
                    formData.append("Description", "Desc");
                    onHandleFormDataSubmitAction(formData);
                  } else {
                    setTouched(
                      Object.keys(validationSchema.fields).reduce(
                        (acc, key) => ({ ...acc, [key]: true }),
                        {}
                      )
                    );
                  }
                }}
                className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1C2B46] hover:bg-[#142035] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#1C2B46]/20"
              >
                {loading ? <LoadingSpinner /> : "Create Article"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default CreateArticle;