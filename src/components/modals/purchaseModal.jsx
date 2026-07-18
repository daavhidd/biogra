import React, { useContext } from "react";
import * as Yup from "yup";
import { Formik, Field } from "formik";
import { ArticleContext } from "../../context/useContext";
import { HiOutlineDownload, HiOutlineCreditCard, HiOutlineMail } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const PurchaseModal = () => {
  const preventPropagation = (event) => {
    event.stopPropagation();
  };

  const {
    selectedArticle,
    loadingPurchase,
    setActivePaymentMethod,
    handlePurchaseFreeArticle,
    handlePurchasePremiumArticle,
  } = useContext(ArticleContext);

  const initialValues = {
    email: "",
    id: 0 || selectedArticle.id,
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string().required("Email address is required"),
  });

  const isFree = selectedArticle.amount === null || selectedArticle.amount === 0;

  return (
    <>
      <Formik
        onSubmit={() => {}}
        initialValues={initialValues}
        validationSchema={validationSchema}
      >
        {({
          values,
          setFieldValue,
          errors,
          touched,
          dirty,
          isValid,
          setTouched,
        }) => (
          <section className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm">
            <div
              onClick={preventPropagation}
              className="relative w-full max-w-md mx-auto bg-white rounded-2xl shadow-2xl transform transition-all duration-300 ease-out"
            >
              {/* Close Button */}
              <button
                onClick={() => setActivePaymentMethod(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 z-10"
              >
                <IoClose className="w-5 h-5 text-gray-500" />
              </button>

              {/* Header */}
              <div className="p-6 pb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-full ${isFree ? 'bg-green-100' : 'bg-blue-100'}`}>
                    {isFree ? (
                      <HiOutlineDownload className={`w-6 h-6 ${isFree ? 'text-green-600' : 'text-blue-600'}`} />
                    ) : (
                      <HiOutlineCreditCard className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {isFree ? "Download Article" : "Purchase Article"}
                    </h2>
                    {!isFree && (
                      <p className="text-sm text-gray-500">
                        ₦ {selectedArticle.amount?.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>

                {/* Article Title */}
                <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border-l-4 border-[#C4A35A]">
                  <p className="text-sm text-gray-600 mb-1">You are about to {isFree ? "download" : "purchase"}:</p>
                  <h3 className="font-semibold text-gray-900 leading-relaxed">
                    "{selectedArticle?.title}"
                  </h3>
                </div>
              </div>

              {/* Form Content */}
              <div className="px-6 pb-6">
                {/* Info Message */}
                <div className="flex items-start gap-3 p-4 mb-6 bg-blue-50 border border-blue-200 rounded-xl">
                  <HiOutlineMail className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-blue-800 leading-relaxed">
                    Please ensure your email address is correct. The article will be sent to this email address.
                  </p>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <Field
                      type="email"
                      id="email"
                      className={`w-full px-4 py-3 pl-11 text-sm bg-white border-2 rounded-xl transition-all duration-200 outline-none ${
                        errors.email && touched.email
                          ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                          : "border-gray-200 focus:border-[#C4A35A] focus:ring-4 focus:ring-orange-100"
                      }`}
                      name="email"
                      value={values.email}
                      placeholder="Enter your email address"
                      onChange={(event) => {
                        setFieldValue("email", event.target.value);
                      }}
                    />
                    <HiOutlineMail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                  {errors.email && touched.email && (
                    <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                      <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() => setActivePaymentMethod(false)}
                    className="flex-1 px-6 py-3 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (!values.email) {
                        setTouched({ ...touched, email: true });
                      }

                      if (dirty && isValid) {
                        const newAdminData = {
                          articleId: values.id,
                          email: values.email,
                        };

                        if (
                          selectedArticle.amount === null ||
                          selectedArticle.amount === undefined ||
                          selectedArticle.amount === 0
                        ) {
                          handlePurchaseFreeArticle(newAdminData);
                        } else {
                          handlePurchasePremiumArticle(newAdminData);
                        }
                      }
                    }}
                    disabled={loadingPurchase}
                    className={`flex-1 px-6 py-3 text-sm font-semibold text-white rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:opacity-70 disabled:cursor-not-allowed ${
                      isFree
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-[#1C2B46] hover:bg-[#1e2d5a]"
                    } transform hover:scale-[1.02] active:scale-[0.98]`}
                  >
                    {loadingPurchase ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        {isFree ? (
                          <HiOutlineDownload className="w-4 h-4" />
                        ) : (
                          <HiOutlineCreditCard className="w-4 h-4" />
                        )}
                        <span>
                          {isFree ? "Download" : "Pay"}
                        </span>
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </Formik>
    </>
  );
};

export default PurchaseModal;