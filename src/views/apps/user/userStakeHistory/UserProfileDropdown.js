// ** React Imports
import React, { useState, Fragment } from "react";



// ** MUI Imports
import Box from "@mui/material/Box";
import Menu from "@mui/material/Menu";
import Badge from "@mui/material/Badge";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";

// ** Icon Imports
// import Icon from "src/@core/components/icon";

// ** Context

import { useSelector } from "react-redux";
import { LuLogOut } from "react-icons/lu";
import { FiSettings } from "react-icons/fi";
import { TbListDetails } from "react-icons/tb";

// ** Styled Components
const BadgeContentSpan = styled("span")(({ theme }) => ({
    width: 8,
    height: 8,
    borderRadius: "50%",
    backgroundColor: theme.palette.success.main,
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
}));

const MenuItemStyled = styled(MenuItem)(({ theme }) => ({
    "&:hover .MuiBox-root, &:hover .MuiBox-root svg": {
        color: theme.palette.primary.main,

    },

}));

const UserDropdown = (props) => {
    // ** Props

    const [anchorEl, setAnchorEl] = useState(null);


    const { userProfileLoading, userProfileData, userProfileError } = useSelector(
        (store) => store.users.usersReducer
    );

    const handleDropdownOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleDropdownClose = (url) => {

        setAnchorEl(null);
    };

    const styles = {
        px: 4,
        py: 1.75,
        width: "100%",
        display: "flex",
        alignItems: "center",
        color: "text.primary",
        textDecoration: "none",
        "& svg": {
            mr: 2.5,
            fontSize: "1.5rem",
            color: "text.secondary",
        },
    };

    const handleLogout = () => {

        handleDropdownClose();
    };

    return (
        <Fragment>
            <Badge
                overlap="circular"
                onClick={handleDropdownOpen}
                sx={{ ml: 2, cursor: "pointer" }}
                badgeContent={<BadgeContentSpan />}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
            >
                <Avatar
                    src={userProfileData?.data?.profilePicture}
                    alt={`${userProfileData?.data?.name}`}
                    onClick={handleDropdownOpen}
                    sx={{ width: 38, height: 38 }}
                />
            </Badge>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => handleDropdownClose()}
                sx={{
                    "& .MuiMenu-paper": { width: 230, mt: "1rem", backgroundColor: "rgba(47, 51, 73, 0.95)", borderRadius:"8px" },
                    "& .css-6hp17o-MuiList-root-MuiMenu-list ": {
                        backgroundColor: "rgba(47, 51, 73, 0.95)",
                        marginBottom: "0px !important",
                        borderRadius:"8px"

                    }
                }}
                anchorOrigin={{
                    vertical: "bottom",
                    //   horizontal: direction === "ltr" ? "right" : "left",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    //   horizontal: direction === "ltr" ? "right" : "left",
                    horizontal: "right",

                }}
            >
                <Box sx={{ padding:"0px 26px", backgroundColor: "rgba(47, 51, 73, 0.95)" }} >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Badge
                            overlap="circular"
                            badgeContent={<BadgeContentSpan />}
                            anchorOrigin={{
                                vertical: "bottom",
                                horizontal: "right",
                            }}
                        >
                            <Avatar
                                alt="Profile picture"
                                src={userProfileData?.data?.profilePicture}
                                sx={{ width: "3.5rem", height: "3.5rem" }}
                            />
                        </Badge>
                        <Box
                            sx={{
                                display: "flex",
                                ml: 2.5,
                                alignItems: "flex-start",
                                flexDirection: "column",
                            }}
                        >
                            <Typography sx={{ fontWeight: 700,fontWeight:" 1.2rem" }}>
                                {userProfileData?.data?.name}
                            </Typography>
                            <Typography variant="body2">{userProfileData?.data?.role}</Typography>
                        </Box>
                    </Box>
                </Box>
                <Divider sx={{ mt: `0 !important`,marginBottom:"0px !important" }} />

                <MenuItemStyled
                    sx={{ p: 0 }}
                    onClick={() => handleDropdownClose("/account-details")}
                >
                    <Box sx={styles}>
                        <TbListDetails />

                        Account Details
                    </Box>
                </MenuItemStyled>
                <Divider sx={{ mt: `0 !important`,marginBottom:"0px !important" }} />
                <MenuItemStyled
                    sx={{ p: 0 }}
                    onClick={() => handleDropdownClose("/pages/account-settings/account")}
                >
                    <Box sx={styles}>
                        <FiSettings />
                        Settings
                    </Box>
                </MenuItemStyled>
                <Divider sx={{ mt: `0 !important`,marginBottom:"0px !important" }} />
                <MenuItemStyled sx={{ p: 0 }} onClick={handleLogout}>
                    <Box sx={styles}>
                        <LuLogOut />
                        Sign Out
                    </Box>
                </MenuItemStyled>
            </Menu>
        </Fragment>
    );
};

export default UserDropdown;
