import Statuscard from "./Statuscard";
import { FiUsers } from "react-icons/fi";
import { TbUserStar } from "react-icons/tb";
import Statustable from "./Statustable";

const Users = () => {
  return (
    <>
      <div className="flex justify-center ">
        <div className="w-4xl">
          <div className="flex justify-between pb-7">
            <h4 className="text-xl font-semibold">User Management</h4>
            <div className="flex gap-2">
              <input
                type="text"
                className="border-2 p-1 rounded-lg text-xs"
                placeholder="Search Users..."
              ></input>
              <select className="border-2 focus:outline-none rounded-lg text-xs w-20">
                <option>All Users</option>
                <option>Farmers</option>
                <option>Buyers</option>
                <option>Active</option>
                <option>Suspended</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pb-3">
            <Statuscard
              icon={<FiUsers />}
              count={"342"}
              type={"Total Farmers"}
              iconcolor={"text-blue-500"}
            />
            <Statuscard
              icon={<FiUsers />}
              count={"905"}
              type={"Total Buyers"}
              iconcolor={"text-green-500"}
            />
            <Statuscard
              icon={<TbUserStar />}
              count={"456"}
              type={"Daily Active Users"}
              iconcolor={"text-purple-500"}
            />
          </div>
          <div>
            <Statustable />
          </div>
        </div>
      </div>
    </>
  );
};
export default Users;
