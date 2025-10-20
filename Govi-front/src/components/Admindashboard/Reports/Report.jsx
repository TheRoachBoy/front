import { useState } from "react";
const Report = () => {
  const [reports, setReports] = useState([
    {
      id: 1,
      against: "Suspicious Farm",
      reportedBy: "Ridmi",
      reason: "Poor quality products",
      status: "pending",
      date: "2024-01-18",
    },
    {
      id: 2,
      against: "Green Valley",
      reportedBy: "Nimal",
      reason: "Late delivery",
      status: "resolved",
      date: "2024-02-05",
    },
    {
      id: 3,
      against: "Fresh Agro",
      reportedBy: "Kavindu",
      reason: "Wrong product received",
      status: "pending",
      date: "2024-02-10",
    },
  ]);

  const resolveReport = (id) => {
    setReports(
      reports.map((report) =>
        report.id === id ? { ...report, status: "resolved" } : report
      )
    );
  };
  return (
    <div className="flex justify-center">
      <div className="w-4xl">
        <div className="flex justify-between">
          <div className="text-xl font-semibold">Reports & Disputes</div>
          <div>
            <select className="focus:outline-none border-2 border-gray-400 px-3 py-1 rounded-lg bg-gray-300 text-sm">
              <option>Pending</option>
              <option>Resolved</option>
              <option>Dismissed</option>
            </select>
          </div>
        </div>
        <div className="p-6">
          {reports.map((report) => (
            <div
              key={report.id}
              className="bg-white shadow rounded-lg p-5 border mb-4"
            >
              <h3 className="text-lg font-semibold">
                Report against {report.against}
              </h3>
              <p className="text-sm text-gray-600">
                Reported by: {report.reportedBy}
              </p>
              <p className="text-sm text-gray-600">Reason: {report.reason}</p>
              <p className="text-sm text-gray-500">Date: {report.date}</p>

              <div className="flex items-center gap-3 mt-4">
                <span
                  className={`text-xs px-2 py-1 rounded-md ${
                    report.status === "pending"
                      ? "bg-orange-500 text-white"
                      : "bg-green-600 text-white"
                  }`}
                >
                  {report.status}
                </span>
                <button className="border px-3 py-1 rounded-md hover:bg-gray-100 text-sm">
                  Contact
                </button>
                {report.status === "pending" && (
                  <button
                    onClick={() => resolveReport(report.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-md text-sm"
                  >
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Report;
