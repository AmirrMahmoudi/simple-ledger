import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 sticky top-0 z-10 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex gap-6 text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-purple-400 transition-colors ${
                isActive ? "text-purple-400" : ""
              }`
            }>
            خانه
          </NavLink>
          <NavLink
            to={"/charts"}
            className={({ isActive }) =>
              `hover:text-purple-400 transition-colors ${
                isActive ? "text-purple-400" : ""
              }`
            }>
            نمودار ها
          </NavLink>
          <NavLink
            to="/add-income"
            className={({ isActive }) =>
              `hover:text-purple-400 transition-colors ${
                isActive ? "text-purple-400" : ""
              }`
            }>
            افزودن درآمد
          </NavLink>
          <NavLink
            to="/add-expense"
            className={({ isActive }) =>
              `hover:text-purple-400 transition-colors ${
                isActive ? "text-purple-400" : ""
              }`
            }>
            افزودن هزینه
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
