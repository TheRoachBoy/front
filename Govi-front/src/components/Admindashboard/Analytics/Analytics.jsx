import Statuscard from "./Statuscard";
import { TbWaveSawTool } from "react-icons/tb";
import { LuUserCheck } from "react-icons/lu";
import { BsBox } from "react-icons/bs";
import { MdOutlineAttachMoney } from "react-icons/md";
import Topperformance from "./Toppeformance";
import Plathformhealth from "./Plathformhelth";

const Analytics = () => {
  return (
    <div className="flex justify-center">
      <div className="w-4xl">
        <div className="text-xl font-semibold">Platform Analytics</div>
        <div className="pt-6 flex gap-2">
          <Statuscard
            symbol={<TbWaveSawTool />}
            color={"text-blue-600"}
            title={"Daily Active Users"}
            count={"456"}
          />
          <Statuscard
            symbol={<LuUserCheck />}
            color={"text-green-600"}
            title={"New Signups Today"}
            count={"23"}
          />
          <Statuscard
            symbol={<BsBox />}
            color={"text-purple-600"}
            title={"Daily Transactions"}
            count={"89"}
          />
          <Statuscard
            symbol={<MdOutlineAttachMoney />}
            color={"text-orange-600"}
            title={"Average Order Value"}
            count={"425"}
          />
        </div>
        <div className="pt-6 flex gap-2">
          <Topperformance />
          <Plathformhealth />
        </div>
      </div>
    </div>
  );
};
export default Analytics;
