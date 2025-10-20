import { useState } from "react";
import Analytics from "./Analytics/Analytics";
import Approvals from "./Approvals/Approvals";
import Overview from "./Overview/Overviev";
import Report from "./Reports/Report";
import Settings from "./Settings/Settings";
import Users from "./Users/Users";
const Navbaradmindashboard = () => {
  const [page, setpage] = useState(<Overview />);
  const [activepage, setactivepage] = useState("Overview");
  const handler = (value) => {
    const pages = {
      Analytics: <Analytics />,
      Approvals: <Approvals />,
      Overview: <Overview />,
      Report: <Report />,
      Settings: <Settings />,
      Users: <Users />,
    };
    setpage(pages[value]);
    setactivepage(value);
  };
  const pagename = (value) => {
    return value === activepage ? "bg-white" : "";
  };
  return (
    <div>
      <div className="flex justify-center">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm">
            Manage users, monitor platform activity, and oversee GoviMart
            operations
          </p>
          <br />
          <div className="flex gap-10 text-sm bg-gray-200 pl-1 pr-1 pt-1 pb-1 rounded-2xl">
            <button
              onClick={() => handler("Overview")}
              className={` ${pagename("Overview")}
              p-0.5 pl-8 pr-8 rounded-2xl focus focus:outline-none`}
            >
              Overview
            </button>

            <button
              onClick={() => handler("Users")}
              className={` ${pagename("Users")}
              p-0.5 pl-8 pr-8 rounded-2xl focus focus:outline-none`}
            >
              Users
            </button>

            <button
              onClick={() => handler("Approvals")}
              className={` ${pagename("Approvals")}
              p-0.5 pl-8 pr-8 rounded-2xl focus focus:outline-none`}
            >
              Approvals
            </button>

            <button
              onClick={() => handler("Report")}
              className={` ${pagename("Report")}
              p-0.5 pl-8 pr-8 rounded-2xl focus focus:outline-none`}
            >
              Reports
            </button>

            <button
              onClick={() => handler("Analytics")}
              className={` ${pagename("Analytics")}
              p-0.5 pl-8 pr-8 rounded-2xl focus focus:outline-none`}
            >
              Analytics
            </button>

            <button
              onClick={() => handler("Settings")}
              className={` ${pagename("Settings")}
              p-0.5 pl-8 pr-8 rounded-2xl focus focus:outline-none`}
            >
              Settings
            </button>
          </div>
          <br />
          <br />
        </div>
      </div>
      <div>{page}</div>
    </div>
  );
};
export default Navbaradmindashboard;
