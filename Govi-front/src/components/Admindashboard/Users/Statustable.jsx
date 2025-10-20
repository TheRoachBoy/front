import { AiOutlineStop } from "react-icons/ai";
import { AiOutlineCheckCircle } from "react-icons/ai";

const Statustable = () => {
  const users = [
    {
      name: "Kamal Silva",
      email: "kamal@example.com",
      type: "farmer",
      location: "Galle",
      joined: "2024-01-20",
      status: "active",
    },
    {
      name: "Nimesha Perera",
      email: "nimesha@example.com",
      type: "buyer",
      location: "Colombo",
      joined: "2024-01-19",
      status: "suspended",
    },
    {
      name: "Rajesh Kumar",
      email: "rajesh@example.com",
      type: "farmer",
      location: "Kandy",
      joined: "2024-01-18",
      status: "pending",
    },
  ];
  const Typebadge = ({ type }) => {
    const color = {
      farmer: "text-white bg-green-500",
      buyer: "text-white bg-blue-500",
    };
    return (
      <div
        className={`rounded-xl p-1 px-0.5 text-xs ${color[type]} flex justify-center items-center`}
      >
        {type}
      </div>
    );
  };
  const Status = ({ status }) => {
    const color = {
      pending: "text-white bg-yellow-500",
      active: "text-white bg-green-500",
      suspended: "text-white bg-red-500",
    };
    return (
      <div
        className={`rounded-xl p-1 px-0.5 text-xs ${color[status]} flex justify-center items-center`}
      >
        {status}
      </div>
    );
  };
  const Icon = ({ type }) => {
    const icons = {
      active: <AiOutlineStop className="text-red-600" />,
      pending: <AiOutlineCheckCircle className="text-green-400" />,
    };
    return icons[type];
  };

  return (
    <div className="border-2   border-gray-300  rounded-2xl">
      <table className="border-collapse w-full">
        <thead>
          <tr className="border-b-2  border-gray-300 text-sm">
            <th className="p-2 w-2/6 font-semibold">User</th>
            <th className="p-2 w-1/6 font-semibold">Type</th>
            <th className="p-2 w-1/6 font-semibold">Location</th>
            <th className="p-2 w-1/6 font-semibold">Joined</th>
            <th className="p-2 w-1/6 font-semibold">Status</th>
            <th className="p-2 pr-3 w-1/6 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr key={i} className="hover:bg-gray-200">
              <td className="p-2 border-t-2  border-gray-300 ">
                <div className="flex gap-2 items-center">
                  <div className="border-2 text-sm rounded-2xl w-8 h-8 flex justify-center items-center bg-gray-200">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-bold">{user.name}</div>
                    <div className="text-xs text-gray-700">{user.email}</div>
                  </div>
                </div>
              </td>
              <td className="p-2 border-t-2  border-gray-300 ">
                <Typebadge type={user.type} />
              </td>
              <td className="text-xs pl-10  border-t-2  border-gray-300">
                {user.location}
              </td>
              <td className="text-xs  pl-10  border-t-2  border-gray-300">
                {user.joined}
              </td>
              <td className="p-2 border-t-2  border-gray-300 ">
                <Status status={user.status} />
              </td>
              <td className="pl-4 border-t-2  border-gray-300  ">
                <Icon type={user.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Statustable;
