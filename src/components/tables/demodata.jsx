import { useState } from "react";
import { Link } from "react-router-dom";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import colors from "../../assets/color";
import loaderImg from "../../assets/images/logoCopy.svg";
// import { useContext } from "react";
// import { ArticleContext } from "../../context/useContext";
const PaymentTable = ({ searchQuery }) => {
  const [loading, setLoading] = useState(false);
  const journalArray = [
    {
      id: 1,
      date: "13/3/2025",
      status: "successful",
      email: "bernado@gmail.com",
    },
    {
      id: 1,
      date: "13/3/2025",
      status: "pending",
      email: "jordan@gmail.com",
    },
    {
      id: 1,
      date: "13/3/2025",
      status: "failed",
      email: "ade@gmail.com",
    },
  ];

  const filteredpaymentHistory = journalArray
    ? journalArray.filter(
        (user) =>
          user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.articlePurchased
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
      )
    : [];

  const dataQuery = searchQuery ? filteredpaymentHistory : journalArray;

  const JournalActionTemplate = (data) => {
    return (
      <div className="flex items-center gap-2 w-100">
        <button className="flex flex-col items-center w-full gap-6 text-center">
          <Link
            to={"#"}
            className="px-10 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 lg:px-8 "
          >
            <div className="flex gap-x-2">Resend</div>
          </Link>
        </button>
      </div>
    );
  };

  const PaymentStatus = (data) => {
    return (
      <p
        className="text-sm font-normal rounded-full"
        style={{
          color:
            data.status === "successful"
              ? "rgba(72, 187, 120, 1)"
              : data.status === "pending"
              ? "rgba(255, 193, 7, 1)"
              : data.status === "failed"
              ? "rgba(220, 53, 69, 1)"
              : "rgba(203, 213, 224, 1)",
        }}
      >
        {data.status === "successful"
          ? "Successful"
          : data.status === "pending"
          ? "Pending"
          : data.status === "failed"
          ? "Failed"
          : "Unknown"}
      </p>
    );
  };

  const PaymentSerialNumber = (data, options) => {
    return (
      <p
        style={{ fontSize: "12px", fontWeight: "700", color: colors.textColor }}
      >
        {options.rowIndex + 1}
      </p>
    );
  };

  const PaymentEmailAddress = (data) => {
    return (
      <p
        style={{ fontSize: "12px", fontWeight: "700", color: colors.textColor }}
      >
        {`${data?.email} `}
      </p>
    );
  };
  const PaymentDate = (data) => {
    return (
      <p
        style={{ fontSize: "12px", fontWeight: "700", color: colors.textColor }}
      >
        {`${data?.date} `}
      </p>
    );
  };

  return (
    <>
      {loading ? (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItem: "center",
            justifyContent: "center",
            margin: "0px auto",
          }}
        >
          <div id="loader-container">
            <center>
              <img
                alt="loader"
                src={loaderImg}
                className="prep-admin-logo"
                style={{ width: "150px", height: "150px" }}
              />
            </center>
          </div>
        </div>
      ) : (
        <div className="min-w-full mb-4 overflow-x-auto border-b border-red-500 width-inherit">
          <DataTable
            value={dataQuery}
            paginator
            rows={10}
            tableStyle={{
              minWidth: "20rem",
              backgroundColor: `${colors.white}`,
            }}
            rowClassName={() => "table-row"}
          >
            <Column
              field="serial"
              header="S/N"
              headerStyle={{
                fontSize: "12px",
                fontWeight: "500",
                color: `${colors.enterPriseTableHeadersColor}`,
              }}
              body={PaymentSerialNumber}
              style={{ width: "10%", padding: "15px" }}
            />
            <Column
              field="email"
              header="EMAIL ADDRESS"
              headerStyle={{
                fontSize: "12px",
                fontWeight: "500",
                color: `${colors.enterPriseTableHeadersColor}`,
              }}
              body={PaymentEmailAddress}
              style={{ width: "20%", padding: "15px" }}
            />

            <Column
              field="date"
              header="DATE"
              headerStyle={{
                fontSize: "12px",
                fontWeight: "500",
                color: `${colors.enterPriseTableHeadersColor}`,
              }}
              body={PaymentDate}
              style={{ width: "20%", padding: "15px" }}
            />

            <Column
              field="status"
              header="STATUS"
              headerStyle={{
                fontSize: "12px",
                fontWeight: "500",
                color: `${colors.enterPriseTableHeadersColor}`,
              }}
              body={PaymentStatus}
              style={{ width: "20%", padding: "15px" }}
            />

            <Column
              header="ACTION"
              headerStyle={{
                width: "100%",
                fontSize: "12px",
                fontWeight: "500",
                display: "flex",
                margin: "0px auto",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: `${colors.enterPriseTableHeadersColor}`,
              }}
              body={JournalActionTemplate}
              style={{ width: "30%", padding: "15px" }}
            />
          </DataTable>
        </div>
      )}
    </>
  );
};

export default PaymentTable;
