import Endpoint from "../utilities/endpoints";
import { RotatingLines } from "react-loader-spinner";
import { ArticleContext } from "../context/useContext";
import { useNavigate, useLocation } from "react-router-dom";
import React, { useEffect, useContext, useState } from "react";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, setLoading } = useContext(ArticleContext);
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const referenceId = queryParams.get("reference");

    if (!referenceId) {
      setError("Missing payment reference ID.");
      return;
    }

    const fetchPaymentDetails = async () => {
      try {
        setLoading(true);
        const response = await Endpoint.confirmPaymentReference(referenceId);
        setPaymentInfo(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching payment details:", err);
        setError("Failed to fetch payment details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentDetails();
  }, [location.search, setLoading]);

  const handleGoBack = () => {
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
        {loading ? (
          <RotatingLines
            visible={true}
            height="80"
            width="80"
            strokeColor="#039BFA"
            strokeWidth="3"
            animationDuration="0.75"
            ariaLabel="rotating-lines-loading"
          />
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          paymentInfo && (
            <>
              <div className="flex justify-center mb-6">
                <div className="bg-green-100 text-green-600 p-4 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m2-5a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-4">
                Payment Successful!
              </h1>
              <p className="text-gray-600 mb-6">
                Thank you for your payment. Your transaction has been completed
                successfully. An a copy of the article sent to you email.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <p className="text-gray-500 text-sm">Transaction Reference</p>
                <p className="font-medium text-gray-800">
                  {paymentInfo.paymentReference || "N/A"}
                </p>
              </div>
            
              <button
                onClick={handleGoBack}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md shadow-md"
              >
                Go to Dashboard
              </button>
            </>
          )
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
