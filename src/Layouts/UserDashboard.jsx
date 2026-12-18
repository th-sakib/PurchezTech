import { BsCartXFill, BsFillCartCheckFill } from "react-icons/bs";
import { IoLogOut } from "react-icons/io5";
import { NavLink, Outlet } from "react-router-dom";
import Navbar from "../Pages/Shared/Navbar/Navbar";
import SmallDNav from "../Pages/Shared/Navbar/SmallDNav/SmallDNav";
import { FaUser } from "react-icons/fa";
import { useLogoutUserMutation } from "../redux/api/apiSlice";
import { useDispatch } from "react-redux";
import { clearUser } from "../redux/features/user/userSlice";
import { toast } from "../lib/sweetAlert/toast";

const UserDashboard = () => {
  const sidebarContentLinks = [
    {
      id: "manage-account",
      path: "manage-account",
      label: "Manage Account",
      icon: <FaUser className="h-4 w-4" />,
    },
    {
      id: "orders",
      path: "orders",
      label: "Orders",
      icon: <BsFillCartCheckFill className="h-4 w-4" />,
    },
    {
      id: "cancelled",
      path: "cancelled",
      label: "Cancelled Orders",
      icon: <BsCartXFill className="h-4 w-4" />,
    },
  ];

  const [logoutUser, { isLoading }] = useLogoutUserMutation();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
      dispatch(clearUser());

      toast.fire({
        icon: "warning",
        title: "You are logged out!",
      });
    } catch (err) {
      console.log(err?.data?.message);
    }
  };

  return (
    <div className="bg-white">
      {/* lg devices nav  */}
      <div className="sticky left-0 top-0 z-50 mx-auto border-b border-slate-300 bg-white">
        <Navbar />
      </div>
      {/* small devices navbar  */}
      <div className="fixed bottom-2 left-2/4 z-50 -translate-x-2/4 md:hidden">
        <SmallDNav />
      </div>

      <div className="relative mx-auto flex max-w-[90vw] flex-row-reverse justify-end bg-white font-sans text-primary-color md:max-w-[88%] md:gap-12 lg:max-w-[95vw] xxl:max-w-[1450px]">
        {/* Second part of layout (non sidebar) */}
        <div className="ml-2 w-full bg-white">
          <Outlet />
        </div>

        {/* Side bar - drawer */}
        <nav className="menu fixed left-1 top-12 m-2 border-b border-r border-slate-300 bg-white px-2 py-9 text-base-content md:left-auto md:ml-3 md:block md:h-screen md:border-b-0 md:py-4">
          {sidebarContentLinks.map((item) => (
            <li key={item.id} className="text-base">
              <NavLink to={item.path}>
                {({ isActive }) => (
                  <>
                    <span className={`${isActive ? "text-accent-color" : ""}`}>
                      {item.icon}
                    </span>
                    <span
                      className={`hidden md:block ${
                        isActive ? "font-bold text-black" : ""
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          ))}

          <button
            className="ml-1 mt-2 flex items-center justify-center hover:text-error md:hidden"
            type="button"
            onClick={handleLogout}
          >
            <IoLogOut className="h-4 w-4" />
          </button>
        </nav>
        <div className="min-w-14 md:min-w-40"></div>
      </div>
    </div>
  );
};

export default UserDashboard;
