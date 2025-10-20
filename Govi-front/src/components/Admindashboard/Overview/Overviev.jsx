import Statuscard from "./Statuscard";
import { FaUserGroup } from "react-icons/fa6";
import { MdOutlineAttachMoney } from "react-icons/md";
import { SiAdguard } from "react-icons/si";
import { FaBox } from "react-icons/fa6";
import { IoFlag } from "react-icons/io5";
import { SiSimpleanalytics } from "react-icons/si";

const Overview = () => {
  return (
    <div className="flex justify-center">
      <div className="w-4xl">
        <div className="lg:flex gap-5">
          <Statuscard
            top={"Total Users"}
            middle={"1,247"}
            bottom={"+15.2% from last month"}
            icon={<FaUserGroup />}
            iconcolor={"text-blue-500"}
            bottomtext={"text-green-700"}
          />
          <Statuscard
            top={"Platform Revenue"}
            middle={"Rs. 125,840"}
            bottom={"+18% from last month"}
            icon={<MdOutlineAttachMoney />}
            iconcolor={"text-green-500"}
            bottomtext={"text-green-700"}
          />
          <Statuscard
            top={"Pending Approvals"}
            middle={"8"}
            bottom={"Requires attention"}
            icon={<SiAdguard />}
            iconcolor={"text-red-500"}
            bottomtext={"text-red-700"}
          />
          <Statuscard
            top={"Active Products"}
            middle={"456"}
            bottom={"Platform wide"}
            icon={<FaBox />}
            iconcolor={"text-purple-500"}
            bottomtext={"text-green-700"}
          />
        </div>
        <div className="flex pt-10 gap-5">
          <div className="w-1/2 h-80 border-2 border-gray-400 rounded-2xl">
            <p className="text-sm p-4">System Alerts</p>
          </div>
          <div className="w-1/2 h-80 border-2 border-gray-400 rounded-2xl p-4">
            <p className="text-sm pb-2 ">Quick Actions</p>
            <div className="flex flex-col gap-2">
              <button className="flex text-xs font-bold items-center gap-2 border-2 border-gray-400 p-2 rounded-lg w-full focus:bg-green-600 focus:text-white">
                <SiAdguard /> Review Pending Approvals
              </button>

              <button className="flex text-xs font-bold items-center gap-2 border-2 border-gray-400 p-2 rounded-lg w-full focus:bg-green-600 focus:text-white">
                <FaUserGroup /> Manage Users
              </button>

              <button className="flex text-xs font-bold items-center gap-2 border-2 border-gray-400 p-2 rounded-lg w-full focus:bg-green-600 focus:text-white">
                <IoFlag /> Handle Reports
              </button>

              <button className="flex text-xs font-bold items-center gap-2 border-2 border-gray-400 p-2 rounded-lg w-full focus:bg-green-600 focus:text-white">
                <SiSimpleanalytics /> View Plathform Analytics
              </button>
            </div>
          </div>
        </div>
        <br />
        <div className="w-full border-2 border-gray-400 rounded-2xl h-60">
          <p className="text-sm p-4">Recent Platform Activity</p>
        </div>
      </div>
    </div>
  );
};
export default Overview;
