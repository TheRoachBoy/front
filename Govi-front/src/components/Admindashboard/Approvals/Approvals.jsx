import Example from "./Dropdown";
import Dropdown from "./Dropdown";
import Statustable from "./Statustable";

const Approvals = () => {
  return (
    <div className="flex justify-center">
      <div className="w-4xl">
        <div className="flex justify-between">
          <div className="text-xl font-semibold">Pending Approvals</div>
          <div>
            <Example />
          </div>
        </div>
        <Statustable />
      </div>
    </div>
  );
};
export default Approvals;
