
import { NavLink, useNavigate } from "react-router-dom";
import Sidebarstroke from "../../assets/icons/sidebarstroke.svg";
import Instagram from "../../assets/icons/instagram.svg";
import Facebook from "../../assets/icons/facebook.svg";
import Tiktok from "../../assets/icons/tiktok.svg";
import Twitter from "../../assets/icons/twitter.svg";

const Sidebar = ({IsAdmin, setOpen}) => {
  const navigate = useNavigate();

  // Get the login status from localStorage and convert to boolean
  const apilogin = localStorage.getItem("islogin") === "true";  // Check for "true" string
  console.log("Login status:", apilogin, IsAdmin);

  const handleNavigation = (event, link) => {
    event.preventDefault(); // Prevent default link behavior

    if (link === "/sign-in" && apilogin) {
      // Perform logout actions if "Log Out" is clicked
      console.log("Logging out...");
      localStorage.removeItem("islogin");  // Clear the login status from localStorage
    }
    navigate(link);
    setOpen(false);
  };

  const usertabs = [
    { id: 1, title: "Home", link: "/" },
    { id: 2, title: "Create", link: "/create" },
    { id: 3, title: "Library", link: "/library" },
    { id: 4, title: "Explore", link: "/explore" },
  ];

  const usertabsbelow = [
    { id: 1, title: "Subscription", link: "/subscription" },
    { id: 2, title: "About", link: "/about" },
    {
      id: 3,
      title: apilogin ? "Log Out" : "Sign In",  // Conditionally show "Log Out" or "Log In"
      link: "/sign-in",
    },
  ];

  const admintabs = [
    { id: 1, title: "Overview", link: "/admin/overview" },
    { id: 2, title: "Users", link: "/admin/user" },
    { id: 3, title: "Songs", link: "/admin/songs" },
    { id: 4, title: "Playlists", link: "/admin/playlists" },
    { id: 5, title: "Royalties", link: "/admin/royalties" },
    { id: 6, title: "Reports", link: "/admin/reports" },
  ];

  const admintabsbelow = [
    { id: 1, title: "Settings", link: "/admin/settings" },
    {
      id: 2,
      title: apilogin ? "Log Out" : "Log In",  // Conditionally show "Log Out" or "Log In"
      link: "/sign-in",
    },
  ];

  return (
    <div className="w-full h-full ">
      <div className="h-full w-full flex flex-col justify-between pt-[35px]">
        {/* top */}
        <div className="flex flex-col gap-[10px]">
          {IsAdmin
            ? admintabs.map((tab) => (
                <NavLink
                  onClick={(event) => handleNavigation(event, tab.link)}
                  key={tab.id}
                  to={tab.link}
                  className={({ isActive }) =>
                    `px-[25px] py-[15px] rounded-[8px] hover:bg-[#C1018C] hover:text-[#FFFFFF] ${
                      isActive
                        ? "bg-[#C1018C] text-[#FFFFFF]"
                        : "text-[#808080]"
                    }`
                  }
                >
                  {tab.title}
                </NavLink>
              ))
            : usertabs.map((tab) => (
                <NavLink
                  onClick={(event) => handleNavigation(event, tab.link)}
                  key={tab.id}
                  to={tab.link}
                  className={({ isActive }) =>
                    `px-[25px] py-[15px] rounded-[8px] hover:bg-[#C1018C] hover:text-[#FFFFFF] ${
                      isActive
                        ? "bg-[#C1018C] text-[#FFFFFF]"
                        : "text-[#808080]"
                    }`
                  }
                >
                  {tab.title}
                </NavLink>
              ))}
        </div>
        {/* below */}
        <div className="flex flex-col gap-[15px]">
          <div className="flex flex-col gap-[10px] mt-[35px]">
            {IsAdmin
              ? admintabsbelow.map((tab) => (
                  <NavLink
                    onClick={(event) => handleNavigation(event, tab.link)}
                    key={tab.id}
                    to={tab.link}
                    className={({ isActive }) =>
                      `px-[25px] py-[15px] rounded-[8px] hover:bg-[#C1018C] hover:text-[#FFFFFF] ${
                        isActive
                          ? "bg-[#C1018C] text-[#FFFFFF]"
                          : "text-[#808080]"
                      }`
                    }
                  >
                    {tab.title}
                  </NavLink>
                ))
              : usertabsbelow.map((tab) => (
                  <NavLink
                    onClick={(event) => handleNavigation(event, tab.link)}
                    key={tab.id}
                    to={tab.link}
                    className={({ isActive }) =>
                      `px-[25px] py-[15px] rounded-[8px] hover:bg-[#C1018C] hover:text-[#FFFFFF] ${
                        isActive
                          ? "bg-[#C1018C] text-[#FFFFFF]"
                          : "text-[#808080]"
                      }`
                    }
                  >
                    {tab.title}
                  </NavLink>
                ))}
          </div>
          <img src={Sidebarstroke} alt="" />
          <div className="flex items-center gap-[11px] justify-center">
            <NavLink>
              <img src={Facebook} alt="" />
            </NavLink>
            <NavLink>
              <img src={Instagram} alt="" />
            </NavLink>
            <NavLink>
              <img src={Tiktok} alt="" />
            </NavLink>
            <NavLink>
              <img src={Twitter} alt="" />
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
