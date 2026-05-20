import { FaBars } from "react-icons/fa";

const Navbar = ({ toggleSidebar }) => {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center rounded-lg">

      {/* Left */}
      <div className="flex items-center gap-4">

        <button
          onClick={toggleSidebar}
          className="lg:hidden text-xl"
        >
          <FaBars />
        </button>

        <h2 className="text-xl font-semibold">
          Welcome Back
        </h2>

      </div>

      {/* Profile */}
      <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
        P
      </div>

    </div>
  );
};

export default Navbar;