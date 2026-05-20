import { NavLink } from "react-router-dom";

import {
  FaHome,
  FaBriefcase,
  FaUsers,
} from "react-icons/fa";

const Sidebar = ({ isSidebarOpen }) => {
  return (
    <div
      className={`
        fixed lg:static top-0 left-0 z-50
        w-64 bg-gray-900 text-white min-h-screen p-5
        transform transition-transform duration-300
        ${
          isSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }
      `}
    >

      <h1 className="text-2xl font-bold mb-10">
        ATS Dashboard
      </h1>

      <div className="space-y-3">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-500"
                : "hover:bg-gray-800"
            }`
          }
        >
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink
          to="/jobs"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-500"
                : "hover:bg-gray-800"
            }`
          }
        >
          <FaBriefcase />
          Jobs
        </NavLink>

        <NavLink
          to="/candidates"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg transition ${
              isActive
                ? "bg-blue-500"
                : "hover:bg-gray-800"
            }`
          }
        >
          <FaUsers />
          Candidates
        </NavLink>

      </div>

    </div>
  );
};

export default Sidebar;