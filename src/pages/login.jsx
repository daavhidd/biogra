import * as Yup from "yup";
import { Link } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import banner from "../assets/images/banner.jpg";
import { loginAdminUser } from "../utilities/auth";
import { useState } from "react";
import Endpoint from "../utilities/endpoints";
import { ToastContainer, toast } from "react-toastify";
import { LoadingSpinner } from "../components";

const Login = () => {
  const initialValues = {
    username: "",
    password: "",
  };

  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    username: Yup.string().required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  return (
    <>
      <ToastContainer />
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
          <Form
            className="h-screen w-screen bg-blue-600 text-[#FDFDFD] flex justify-center bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${banner})` }}
          >
            <div className="w-full max-w-[1440px] flex flex-col items-center md:flex-row justify-center gap-28 mx-3">
              <div className="bg-primary border rounded-md border-darkGray glass-bg w-full max-w-lg min-h-[458px] flex flex-col gap-4 p-[25px] md:p-[36px] justify-center">
                <div>
                  <h2 className="text-[#FDFDFD] font-normal mb-4 text-[1.5rem]">
                    Admin Login
                  </h2>
                  <p className="text-[#a1a1a1] font-normal text-sm">
                    Sign in into your account using your admin username and{" "}
                    <br className="hidden md:block" /> password.
                  </p>
                </div>

                <div className="flex flex-col items-center w-full gap-3 my-6 mb-10">
                  <div className="flex flex-col w-full gap-4">
                    <div className="w-full flex flex-col gap-2">
                      <Field
                        type="email"
                        id="email"
                        className={`border outline-none bg-transparent font-normal text-sm sm:text-base rounded-lg w-full px-4 py-3 ${
                          errors.username && touched.username
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-300 focus:border-primary"
                        } focus:ring-1 focus:ring-primary outline-none`}
                        name="email"
                        value={values.username}
                        placeholder="email"
                        onChange={(event) => {
                          setFieldValue("username", event.target.value);
                        }}
                      />
                      {errors.username && touched.username && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.username}
                        </p>
                      )}
                    </div>
                    <div className="w-full flex flex-col gap-2">
                      <Field
                        type="text"
                        id="password"
                        className={`border outline-none bg-transparent font-normal text-sm sm:text-base rounded-lg w-full px-4 py-3 ${
                          errors.password && touched.password
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-300 focus:border-primary"
                        } focus:ring-1 focus:ring-primary outline-none`}
                        name="password"
                        value={values.password}
                        placeholder="password"
                        onChange={(event) => {
                          setFieldValue("password", event.target.value);
                        }}
                      />
                      {errors.password && touched.password && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.password}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* <div className="flex items-center justify-between w-full my-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded cursor-pointer border-darkGray bg-primary checked:bg-secondary"
                      />
                      <span className="text-xs md:text-sm font-normal text-[#737373]">
                        Remember me
                      </span>
                    </div>
                    <Link
                      className="text-xs font-normal md:text-sm text-secondary"
                      to={"#"}
                    >
                      Forgot Passcode?
                    </Link>
                  </div> */}
                </div>

                <div className="flex flex-col items-center w-full gap-6 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (dirty && isValid) {
                        const handleLogin = async (values) => {
                          try {
                            setLoading(true);
                            const payload = {
                              username: values?.username,
                              password: values?.password,
                            };
                            const response = await Endpoint.login(payload);
                            // console.log(response?.data, "Response data from login here!!!!!");
                            if (response?.data) {
                              loginAdminUser(response?.data);
                              toast.success("Login succesful");
                            }
                            setLoading(false);
                          } catch (err) {
                            setLoading(false);
                            console.log("Error fetching login details", err);
                            toast.error("User not found");
                          }
                        };
                        handleLogin(values);
                      } else {
                        setTouched(
                          Object.keys(errors).reduce(
                            (acc, key) => ({ ...acc, [key]: true }),
                            {}
                          )
                        );
                      }
                    }}
                    className="px-10 py-2 text-sm font-medium text-white bg-[#1C2B46] rounded-full lg:px-8 "
                  >
                    <div className="flex gap-x-2">
                      {loading ? <LoadingSpinner /> : "Login"}
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default Login;
