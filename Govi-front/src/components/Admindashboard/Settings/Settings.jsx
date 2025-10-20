import Troggleswitch from "./Troggleswitch";
import { FiDatabase } from "react-icons/fi";
import { TbWorld } from "react-icons/tb";
import { AiOutlineLock } from "react-icons/ai";

const Settings = () => {
  return (
    <>
      <div className=" flex justify-center">
        <div className="w-4xl">
          <div className="font-semibold text-xl">System Settings</div>
          <div className="pt-4 flex gap-2">
            <div className="w-1/2  border-2 border-gray-300 rounded-2xl">
              <div className="font-semibold text-sm p-3">
                Platform Configuration
              </div>
              <div>
                <div className="flex justify-between px-2 py-3 border-b-2 border-gray-300">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold">
                      Maintenance Mode
                    </span>
                    <span className="text-xs">
                      Enable to peform system updates
                    </span>
                  </div>
                  <div>
                    <Troggleswitch />
                  </div>
                </div>
                <div className="flex justify-between px-2 py-3 border-b-2 border-gray-300">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold">
                      Auto-Approve Farmers
                    </span>
                    <span className="text-xs">
                      Automaticaly approve new farmers registrations
                    </span>
                  </div>
                  <div>
                    <Troggleswitch />
                  </div>
                </div>
              </div>
              <div className="flex justify-between px-2 py-3">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold">
                    Email Notifications
                  </span>
                  <span className="text-xs">
                    Send system notification via email
                  </span>
                </div>
                <div>
                  <Troggleswitch />
                </div>
              </div>
            </div>
            <div className="w-1/2  border-2 border-gray-300 rounded-2xl">
              <div className="font-semibold text-sm p-3">Security Settings</div>
              <div>
                <div className="flex justify-between px-2 py-3 border-b-2 border-gray-300">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold">
                      Two-Factor Authentication
                    </span>
                    <span className="text-xs">
                      Require 2FA for admin accounts
                    </span>
                  </div>
                  <div>
                    <Troggleswitch />
                  </div>
                </div>
                <div className="flex justify-between px-2 py-3 border-b-2 border-gray-300">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold">
                      Session Timeout
                    </span>
                    <span className="text-xs">Autologout after inactivity</span>
                  </div>
                  <div>
                    <select className="focus:outline-none px-2 py-1 border-2 text-xs border-gray-400 bg-gray-200 rounded-xl">
                      <option>15m</option>
                      <option>30m</option>
                      <option>1h</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-between px-2 py-3">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold">
                    Activity logging
                  </span>
                  <span className="text-xs">Log all admin activities</span>
                </div>
                <div>
                  <Troggleswitch />
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-36 border-2 border-gray-300 rounded-2xl mt-3">
            <div className="font-semibold text-sm p-3">System Information</div>
            <div className="flex">
              <div className="w-1/3 flex flex-col gap-1 justify-center items-center">
                <span className="text-4xl text-blue-700">
                  <FiDatabase />
                </span>
                <p className="font-semibold">Database</p>
                <p className="text-xs">PostgreSQL 14.2</p>
              </div>
              <div className="w-1/3 flex flex-col gap-1 justify-center items-center">
                <span className="text-4xl text-purple-700">
                  <TbWorld />
                </span>
                <p className="font-semibold">CDN</p>
                <p className="text-xs">Active Worldwide</p>
              </div>
              <div className="w-1/3 flex flex-col gap-1 justify-center items-center">
                <span className="text-4xl text-green-700">
                  <AiOutlineLock />
                </span>
                <p className="font-semibold">SSL Certificate</p>
                <p className="text-xs">Valid until Dec 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Settings;
