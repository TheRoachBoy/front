import Button from "./Button";
import { MdOutlineAdsClick } from "react-icons/md";
import { FaBan } from "react-icons/fa";
import { AiOutlineEye } from "react-icons/ai";
const Statustable = () => {
  const approvals = [
    {
      name: "Organic Cauliflower",
      author: "Rajesh Kumar",
      category: "vegetables",
      price: "Rs. 150/kg",
      submitted: "2024-01-20",
      image: "🥦",
    },
    {
      name: "Fresh Mangoes",
      author: "Nimesha",
      category: "fruits",
      price: "Rs. 280/kg",
      submitted: "2024-01-19",
      image: "🥭",
    },
  ];
  return (
    <div className="pt-6">
      {approvals.map((item) => (
        <div className="w-full h-35 border-2 border-gray-300 rounded-2xl mb-5 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-20 h-20 rounded-xl bg-gray-200 p-1 flex justify-center items-center m-2">
              {item.image}
            </div>
            <div>
              <span className="font-semibold">{item.name}</span>
              <br />
              By <span className="text-sm">{item.author}</span>
              <div className="flex gap-3 text-xs text-gray-600">
                <span>Catagory: {item.category}</span>
                <span>Price: {item.price}</span>
                <span>Submited: {item.submitted}</span>
              </div>
            </div>
          </div>
          <div>
            <Button
              name={"Approve"}
              bgcolor={"bg-green-700"}
              textcolor={"text-white"}
              icon={<MdOutlineAdsClick />}
            />
            <Button
              name={"Reject"}
              bgcolor={"bg-white"}
              textcolor={"text-red-600"}
              icon={<FaBan />}
            />
            <Button
              name={"Review"}
              bgcolor={"bg-white"}
              textcolor={"text-black"}
              icon={<AiOutlineEye />}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
export default Statustable;
