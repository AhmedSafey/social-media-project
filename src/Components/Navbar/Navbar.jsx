import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  // Link,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";




export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export default function MyNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const loggedMenuItems = ["Home", "Log Out"];
  const unLoggedMenuItems = ["Register", "Login"];
  const { userLogin, setuserLogin } = useContext(AuthContext)
  const navigate = useNavigate()

  function logOut() {
    localStorage.removeItem(["userToken"]);
    setuserLogin(null);
    navigate("/login");
  }

  return (
    <Navbar className="bg-blue-400">
      <NavbarMenuToggle
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="sm:hidden"
      />
      <NavbarBrand>

        <p className="font-bold text-white"><Link to="/">Social-Media-App</Link></p>
      </NavbarBrand>



      <NavbarContent as="div" justify="end">
        <NavbarContent className="hidden sm:flex gap-4 text-white" justify="center">

          {userLogin !== null && (
            <NavbarItem>
              <Link color="foreground" to="/">
                Home
              </Link>
            </NavbarItem>
          )
          }

          {userLogin === null && (
            <>
              <NavbarItem>
                <Link color="foreground" to="/login">
                  Login
                </Link>
              </NavbarItem>
              <NavbarItem>
                <Link color="foreground" to="/register">
                  Register
                </Link>
              </NavbarItem>
            </>
          )
          }




        </NavbarContent>
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">

            <DropdownItem key="settings">
              <Link className="w-full block" to="/profile"> Profile</Link>
            </DropdownItem>

            <DropdownItem key="logout" color="danger" onClick={() => logOut()}>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
      <NavbarMenu>
        {userLogin ? loggedMenuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              onClick={item == "Log Out" && function () { logOut() }}
              className="w-full block"
              color={
                index === 2 ? "primary" : index === loggedMenuItems.length - 1 ? "danger" : "foreground"
              }
              to={`/${item === "Log Out" ? "login" : item}`}
              size="lg"
            >
              {item}
            </Link>
          </NavbarMenuItem>
        )) : unLoggedMenuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              className="w-full block"
              color={
                index === 2 ? "primary" : index === unLoggedMenuItems.length - 1 ? "danger" : "foreground"
              }
              to={`/${item}`}
              size="lg"
            >
              {item}
            </Link>
          </NavbarMenuItem>))}
      </NavbarMenu>
    </Navbar>
  );
}
