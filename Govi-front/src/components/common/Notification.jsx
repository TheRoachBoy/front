import React from "react";
import { FaBeer } from "react-icons/fa";
import { MdNotifications } from "react-icons/md";
const Notification = ({ size }) => {
  return (
    <>
      <span className={`text-${size}`}>
        <MdNotifications />
      </span>
    </>
  );
};
export default Notification;
