/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Drawer,
  Typography,
  Toolbar,
  CssBaseline,
  IconButton,
  // AppBar,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
import { http } from "@/app/services/http-service";
import { useRouter } from "next/navigation";
import MenuIcon from "@mui/icons-material/Menu";
import AppLoading from "@/app/components/AppLoading";

const drawerWidth = 240;

const BtnMainMenu = styled(ListItemButton)(({ theme }) => ({
  "&.Mui-selected": {
    backgroundColor: "#0d834e", // Custom background color for selected state
    // boxShadow: 10,
    color: "white", // Optional: change text color for selected state
    "&:hover": {
      // boxShadow: 4,
      backgroundColor: "#0d834e", //"#5baffe", // Custom hover background color for selected state
    },
  },
  backgroundColor: "#f0f0f0",
  // textTransform: "uppercase",
  padding: theme.spacing(0.7, 1.5), // ปรับ padding ให้เล็กลง
  margin: "8px",
  borderRadius: "8px",
  "&:hover": {
    backgroundColor: "#b6decc",
    color: "black",
    // boxShadow: 4,
  },
}));
const BtnSubMenu = styled(ListItemButton)(({ theme }) => ({
  "&.Mui-selected": {
    backgroundColor: "#f0f0f0",
    color: "white",
    "&:hover": {
      backgroundColor: "#0d834e",
    },
  },
  // textTransform: "uppercase",
  padding: theme.spacing(0, 1.5), // ปรับ padding ให้เล็กลง
  // minHeight: 32, // ลดความสูงของปุ่ม
  // backgroundColor: "#f0f0f0",
  margin: "2px",
  borderRadius: "8px",
  "&:hover": {
    backgroundColor: "#b6decc",
    color: "black",
  },
}));

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })<{
  open?: boolean;
}>(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create("margin", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-${drawerWidth}px`,
  ...(open && {
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: 0,
  }),
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

// const DrawerHeader = styled("div")(({ theme }) => ({
//   display: "flex",
//   alignItems: "center",
//   padding: theme.spacing(0, 1),
//   // necessary for content to be below app bar
//   ...theme.mixins.toolbar,
//   justifyContent: "flex-end",
// }));

// const drawerWidth = 240;

// const CustomStyledListItemButton = styled(ListItemButton)(({ theme }) => ({
//   "&.Mui-selected": {
//     backgroundColor: "#007aff", // Custom background color for selected state
//     // boxShadow: 10,
//     color: "white", // Optional: change text color for selected state
//     "&:hover": {
//       // boxShadow: 4,
//       backgroundColor: "#007aff", //"#5baffe", // Custom hover background color for selected state
//     },
//   },

//   backgroundColor: "#f0f0f0",
//   margin: "8px",
//   borderRadius: "8px",
//   "&:hover": {
//     backgroundColor: "#f0f0f0",
//     // color: "white",
//     // boxShadow: 4,
//   },
//   "&:selection": {
//     backgroundColor: "red",
//   },
// }));

// function removeRole() {
//   http.get("/api/auth/removerole");
// }

// type MainMenuItems = {
//   label: string;
//   href: string;
//   dropdown: boolean;
// };
type MenuItems = {
  label: string;
  href: string;
};

const setSubMenuItem: Array<MenuItems> = [
  {
    label: "Account assignment group",
    href: "assign-group",
  },
  {
    label: "Address",
    href: "address",
  },
  {
    label: "Attrbute one",
    href: "#",
  },
  {
    label: "Bank branch",
    href: "bank-branch",
  },
  {
    label: "Business partner category",
    href: "business-partner",
  },
  {
    label: "Carrier",
    href: "carrier",
  },
  {
    label: "Check rule",
    href: "check-rule",
  },
  {
    label: "Company code",
    href: "company", //"/uploads/company",
  },
  {
    label: "Country",
    href: "country", //"/uploads/country",
  },
  {
    label: "Currency",
    href: "currency",
  },
  {
    label: "Customer classification",
    href: "customer-classification",
  },
  {
    label: "Customer group",
    href: "customer-group",
  },
  {
    label: "Delivery priority",
    href: "delivery-priority",
  },
  {
    label: "Distribution channel",
    href: "distribution-channel",
  },
  {
    label: "Exchange rate type",
    href: "exchange-rate-type",
  },
  {
    label: "Gender",
    href: "gender", //"/uploads/gender",
  },
  {
    label: "Incoterm",
    href: "incoterm",
  },
  {
    label: "Language",
    href: "language", //"/uploads/language",
  },
  {
    label: "Payment term",
    href: "payment-term",
  },
  {
    label: "Price list",
    href: "price-list",
  },
  {
    label: "Reconciliation account",
    href: "recon-account",
  },
  {
    label: "Region",
    href: "region",
  },
  {
    label: "Risk class",
    href: "risk-class",
  },
  {
    label: "Sales district",
    href: "sales-district",
  },
  {
    label: "Sales Group",
    href: "sales-group",
  },
  {
    label: "Sales office",
    href: "sales-office",
  },
  {
    label: "Shipping condition",
    href: "shipping-condition",
  },
  {
    label: "Tax classification",
    href: "tax-classification",
  },
  {
    label: "Trading partner",
    href: "trading-partner",
  },
  {
    label: "Transportation zone",
    href: "transport-zone",
  },
  {
    label: "User DOA",
    href: "user-doa",
  },
  {
    label: "Users",
    href: "users",
  },
  {
    label: "Withholding tax code",
    href: "with-holding-tax-code",
  },
];

export default function MoblieLayout(
  // obj: any,
  {
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>
) {
  const [user, setUser] = useState<any>({});
  // const [navSubTitle, setNavSubTitle] = useState<string>("");
  // const [navMainTitle, setNavMainTitle] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  // const [mainMenu, setMainMenu] = useState<any>([]);
  // const [subMenu, setSubMenu] = useState<any>(setSubMenuItem);
  const [uploadsMenu, setUploadsMenu] = useState(false);
  const [menuActive, setMenuActive] = useState<string>("");
  // const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  // const [countAlert, setCountAlert] = useState<number>(0);
  // const [elUser, setElUser] = useState(false);
  // const [roleId, setRoleId] = useState<number>(1);
  const router = useRouter();

  // const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
  //   null
  // );
  // const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
  //   null
  // );

  // const toggleSidebar = () => {
  //   setIsSidebarOpen((prev) => !prev);
  // };

  // const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
  //   setAnchorElUser(event.currentTarget);
  // };

  // const handleCloseNavMenu = () => {
  //   setAnchorElNav(null);
  // };

  // const handleCloseUserMenu = async () => {
  //   setAnchorElUser(null);
  // };

  // const handleLogout = async () => {
  //   await http.post("/api/auth/logout", {}, { withCredentials: true });
  //   router.push("/login");
  // };

  useEffect(() => {
    http.get("/api/auth/page-me").then((res) => setUser(res.data));
    // const menu = setSubMenuItem();
    // setSubMenu(menu);
    const url = window.location.pathname;
    // console.log(url.substring(1));

    setMenuActive(url);
    activeMainMenu();
    if (url.indexOf("upload") > -1) {
      setOpen(true);
    } else {
      setOpen(false);
    }
    http.get("/api/dashboard/table").then((res) => {
      if (res.data.length > 0) {
        const count = res.data.filter((item: any) => item.approver).length;
        // setCountAlert(count);
      }
    });
  }, []);

  const activeMainMenu = () => {
    if (open && menuActive.indexOf("/app/uploads") > -1) {
      setUploadsMenu(true);
    } else {
      setUploadsMenu(false);
    }
  };

  // Toggle dropdown menu
  const handleClick = () => {
    setOpen(!open);
    setUploadsMenu(open);
    activeMainMenu();
  };
  // if (sesExp) {
  //   <AppLoading />;
  // } else {
  if (!user.roleId) return <AppLoading />;
  return (
    <Box sx={{ display: "flex", height: 90 }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        open={openSidebar}
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "#0d834e",

          // py: "11px",
        }}
        onClick={() => setOpenSidebar(!openSidebar)}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={() => setOpen(!open)}
            edge="start"
            // sx={{ mr: 2 }}
          >
            {openSidebar ? <CloseIcon sx={{ fontSize: 44 }} /> : <MenuIcon />}
          </IconButton>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              src="/icon/toa-icon.png"
              style={{ width: "auto", height: "40px" }}
              alt=""
            />
            <Box sx={{ display: openSidebar ? "none" : "" }}>
              <Typography
                variant="h4"
                className="unna-font"
                sx={{
                  mt: "4px",
                  fontSize: 20,
                  fontWeight: 900,
                  lineHeight: "14px",
                }}
              >
                Create/Change Customer Master
              </Typography>
              {/* <Typography variant="body1" sx={{ fontWeight: 900 }}>
                <span style={{ color: "GrayText" }}>{navMainTitle}</span>{" "}
                <span>{navSubTitle}</span>
              </Typography> */}
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      {/* ********* */}
      <Drawer
        // variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            display: "flex",
            backgroundColor: "white",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100vh", // Ensures full height for the sidebar
          },
        }}
        // variant="persistent"
        anchor="left"
        open={openSidebar}
        onClick={(e: any) =>
          e.target.innerText === "" && setOpenSidebar(!openSidebar)
        }
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            padding: "16px",
            // marginTop: 11,
          }}
        >
          <Box sx={{ ml: 2 }}>
            <Typography variant="subtitle1">{user.user}</Typography>
            <Typography variant="body2" color="textSecondary">
              {user.role === "CEO"
                ? ""
                : user.role === "Admin"
                ? user.role
                : user.divName}
            </Typography>
          </Box>
        </Box>

        {/* Divider to separate avatar from the menu */}
        {/* <Divider /> */}
        {/* Main content area */}
        <Box sx={{ flexGrow: 1, overflow: "auto" }}>
          <List>
            {/* Static List Item with Button Style */}

            <ListItem
              disablePadding
              // sx={{ display: user.role !== "CEO" ? "none" : "" }}
            >
              <NextLink
                href="/app/dashboard"
                legacyBehavior
                style={{ textDecoration: "none" }}
              >
                <BtnMainMenu
                  selected={menuActive.indexOf("dashboard") > -1 ? true : false}
                  sx={{
                    boxShadow: menuActive === "dashboard" ? 4 : 0,
                    textDecoration: "none",
                  }}
                  onClick={() => {
                    setMenuActive("dashboard");
                  }}
                >
                  <ListItemText
                    primaryTypographyProps={{ fontSize: "14px" }}
                    primary="Dashboard"
                  />
                </BtnMainMenu>
              </NextLink>
            </ListItem>

            {/* Dropdown Menu with Button Style */}

            <>
              <BtnMainMenu
                sx={
                  {
                    // display: menuDisplay,
                    // boxShadow: managementMenu ? 4 : 0,
                  }
                }
                // selected={managementMenu}
                onClick={handleClick}
              >
                <ListItemText
                  primaryTypographyProps={{ fontSize: "14px" }}
                  primary="Upload Possible Entries"
                />
                {open ? <ExpandLess /> : <ExpandMore />}
              </BtnMainMenu>

              {/* Nested Dropdown Items */}

              <Collapse in={open} timeout="auto" unmountOnExit>
                {setSubMenuItem.map((item: MenuItems) => {
                  return (
                    <List
                      component="div"
                      sx={{ ml: 3 }}
                      disablePadding
                      key={item.label}
                    >
                      <NextLink
                        href={
                          item.href === "#" ? "#" : "/app/uploads/" + item.href
                        }
                        legacyBehavior
                        style={{ textDecoration: "none" }}
                      >
                        <BtnSubMenu
                          LinkComponent={NextLink}
                          // sx={{
                          //   boxShadow:
                          //     menuActive === item.href.substring(1) ? 4 : 0,
                          // }}
                          // selected={
                          //   menuActive.indexOf(item.href.substring(1)) > -1
                          //     ? true
                          //     : false
                          // }
                          onClick={() => {
                            setMenuActive(item.href.substring(1));
                          }}
                        >
                          <ListItemText
                            primaryTypographyProps={{
                              fontSize: "12px",
                            }}
                            primary={item.label}
                          />
                        </BtnSubMenu>
                      </NextLink>
                    </List>
                  );
                })}
              </Collapse>
            </>
            <ListItem disablePadding>
              <NextLink
                href="#"
                legacyBehavior
                style={{ textDecoration: "none" }}
              >
                <BtnMainMenu
                  // selected={
                  //   menuActive.indexOf("monthly-report") > -1 ? true : false
                  // }
                  sx={{
                    boxShadow: menuActive === "monthly-report" ? 4 : 0,
                    textDecoration: "none",
                  }}
                  // onClick={() => {
                  //   setMenuActive("monthly-report");
                  //   setNavMainTitle("");
                  //   setNavSubTitle("Monthly Report");
                  //   setManagementMenu(false);
                  // }}
                >
                  <ListItemText
                    primaryTypographyProps={{ fontSize: "14px" }}
                    primary="Report"
                  />
                </BtnMainMenu>
              </NextLink>
            </ListItem>
          </List>
        </Box>

        {/* Logout at the Bottom Footer */}
        <Box>
          {/* <Divider /> */}
          <List>
            <ListItem disablePadding>
              <ListItemButton
                style={{ marginBottom: 30 }}
                onClick={() => {
                  // signOut({ callbackUrl: "/login" });
                  router.push("/login");
                }}
                sx={{
                  backgroundColor: "#e53761",
                  margin: "8px",
                  textDecoration: "none",
                  borderRadius: "8px",
                  "&:hover": {
                    backgroundColor: "#e53761",
                    color: "white",
                  },
                }}
              >
                <ListItemIcon>
                  <LogoutIcon />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* ******** */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Toolbar />

        <div
          style={{ marginInlineStart: 20, marginInlineEnd: 20, marginTop: 40 }}
        >
          {children}
        </div>
      </Box>
    </Box>
  );
}
