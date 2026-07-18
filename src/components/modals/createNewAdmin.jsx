import * as Yup from "yup";
import { Formik, Field } from "formik";
import { MdClose } from "react-icons/md";
import { FaUserFriends } from "react-icons/fa";
import { HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";
import { LoadingSpinner } from "../../components";
import { useState } from "react";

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

const CreateNewAdmin = ({ setCreateAdmin, loading, createNewAdmin }) => {
  const [showPassword, setShowPassword] = useState(false);

  const initialValues = {
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName:  Yup.string().required("Last name is required"),
    userName:  Yup.string().required("Username is required"),
    email:     Yup.string().email("Invalid email").required("Email is required"),
    password:  Yup.string().min(6, "At least 6 characters").required("Password is required"),
  });

  return (
    <Formik
      onSubmit={() => {}}
      initialValues={initialValues}
      validationSchema={validationSchema}
    >
      {({ values, setFieldValue, errors, touched, dirty, isValid, setTouched }) => (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(4px)",
          }}
          onClick={() => setCreateAdmin(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="zoomsin bg-white w-full max-w-[560px] rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#1C2B46] px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <FaUserFriends className="text-[#C4A35A] text-lg" />
                </div>
                <div>
                  <h2 className="text-white font-semibold text-base leading-tight">
                    Create New Admin
                  </h2>
                  <p className="text-white/50 text-xs mt-0.5">
                    Fill in the details below
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCreateAdmin(false)}
                className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <MdClose className="text-lg" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 flex flex-col gap-5">
              {/* Row 1 — First + Last name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FieldWrap label="First Name" error={errors.firstName} touched={touched.firstName} required>
                  <Field
                    type="text"
                    name="firstName"
                    placeholder="e.g. John"
                    className={inputCls(errors.firstName && touched.firstName)}
                    value={values.firstName}
                    onChange={(e) => setFieldValue("firstName", e.target.value)}
                  />
                </FieldWrap>

                <FieldWrap label="Last Name" error={errors.lastName} touched={touched.lastName} required>
                  <Field
                    type="text"
                    name="lastName"
                    placeholder="e.g. Doe"
                    className={inputCls(errors.lastName && touched.lastName)}
                    value={values.lastName}
                    onChange={(e) => setFieldValue("lastName", e.target.value)}
                  />
                </FieldWrap>
              </div>

              {/* Row 2 — Username + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FieldWrap label="Username" error={errors.userName} touched={touched.userName} required>
                  <Field
                    type="text"
                    name="userName"
                    placeholder="e.g. johndoe123"
                    className={inputCls(errors.userName && touched.userName)}
                    value={values.userName}
                    onChange={(e) => setFieldValue("userName", e.target.value)}
                  />
                </FieldWrap>

                <FieldWrap label="Email Address" error={errors.email} touched={touched.email} required>
                  <Field
                    type="email"
                    name="email"
                    placeholder="e.g. john@example.com"
                    className={inputCls(errors.email && touched.email)}
                    value={values.email}
                    onChange={(e) => setFieldValue("email", e.target.value)}
                  />
                </FieldWrap>
              </div>

              {/* Row 3 — Password */}
              <FieldWrap label="Password" error={errors.password} touched={touched.password} required>
                <div className="relative">
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Min. 6 characters"
                    className={`${inputCls(errors.password && touched.password)} pr-11`}
                    value={values.password}
                    onChange={(e) => setFieldValue("password", e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword
                      ? <HiOutlineEyeSlash className="text-lg" />
                      : <HiOutlineEye className="text-lg" />
                    }
                  </button>
                </div>
              </FieldWrap>
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 flex items-center gap-3">
              <button
                onClick={() => setCreateAdmin(false)}
                className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={loading}
                onClick={() => {
                  if (dirty && isValid) {
                    createNewAdmin({
                      firstname: values.firstName,
                      lastname:  values.lastName,
                      username:  values.userName,
                      email:     values.email,
                      password:  values.password,
                    });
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
                {loading ? <LoadingSpinner /> : "Create Admin"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default CreateNewAdmin;