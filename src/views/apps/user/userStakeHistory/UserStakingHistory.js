import { Box, Card, CardHeader, IconButton, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import KGCNightLogo from "../../../../assets/img/KGCNightLogo.png";
import DayLogoKGC from "../../../../assets/img/DayLogoKGC.png";
import { useDispatch, useSelector } from "react-redux";
import * as Icon from "react-feather";
import { changeMode } from "../../../../redux/actions/customizer";
import {
    getUserProfile,
    getUserStakingList,
} from "../../../../redux/actions/users/usersActions";
import UserDropdown from "./UserProfileDropdown";
import { LuMenu } from "react-icons/lu";
import { kgcToUSDT } from "../../../../contract/staking";
import { useParams } from "react-router-dom";


const columns = [
    {
        flex: 0.1,
        minWidth: 45,
        field: "serialno",
        headerName: "#",
        renderCell: ({ row }) => (
            <Typography sx={{ color: "text.secondary" }}>{row?.serialno}</Typography>
        ),
    },
    {
        flex: 0.1,
        minWidth: 105,
        field: "datetime",
        headerName: "DATE",
        renderCell: ({ row }) => (
            <Typography sx={{ color: "text.secondary" }}>{row?.datetime}</Typography>
        ),
    },
    {
        flex: 0.1,
        minWidth: 105,
        field: "package",
        headerName: "PACKAGE (BRC)",
        renderCell: ({ row }) => (
            <Typography sx={{ color: "text.secondary" }}>
                {row?.package} BRC
            </Typography>
        ),
    },
    {
        flex: 0.1,
        minWidth: 85,
        field: "usdc",
        headerName: "PACKAGE ($)",
        renderCell: ({ row }) => (
            <Typography sx={{ color: "text.secondary" }}>${row?.usdc}</Typography>
        ),
    },
    {
        flex: 0.1,
        minWidth: 105,
        field: "closedate",
        headerName: "CLOSE DATE",
        renderCell: ({ row }) => (
            <Typography sx={{ color: "text.secondary" }}>{row?.closedate}</Typography>
        ),
    },
];
const toFixedDecimal = 4;
const formatNumber = (value, decimals) => {
    return Number(value)?.toFixed(decimals);
};
export default function UserStakingHistory() {
    const customizer = useSelector((state) => state.customizer.customizer);
    const dispatch = useDispatch();
   const { id } = useParams();

      const [data, setData] = useState([]);

    const [paginationModel, setPaginationModel] = useState({
        page: 1,
        pageSize: 10,
    });
    const [params, setParams] = useState({ limit: 10, page: 1 });

    const { userStakingLoading, userStakingData, userStakingError } = useSelector(
        (state) => state.users.usersReducer
    );
    const themeChangeHandler = () => {
        localStorage.setItem(
            "theme",
            customizer?.theme === "dark" ? "light" : "dark"
        );
        dispatch(changeMode(customizer?.theme === "dark" ? "light" : "dark"));
    };

    useEffect(() => {
        dispatch(getUserProfile({ userId: id }));
    }, [id]);

    useEffect(() => {
        dispatch(
            getUserStakingList({ params, userId: id })
        );
    }, [dispatch, params,id]);
    const formattedData = userStakingData
        ? userStakingData?.data?.map((historyItem, index) => ({
            id: index + 1 + userStakingData?.paginate?.offset,
            serialno: index + 1 + userStakingData?.paginate?.offset,
            datetime: new Date(historyItem?.createdAt)?.toLocaleDateString(),
            package: historyItem?.amount
                ? formatNumber(historyItem?.amount, toFixedDecimal)
                : 0,
            usdc: historyItem?.transactionId?.fiatAmount || 0,
            closedate: new Date(historyItem?.endDate)?.toLocaleDateString(),
        }))
        : [];

         useEffect(() => {
            const updateDataWithUSDT = async () => {
              if (!userStakingData) return;
              const val = await kgcToUSDT(Number(userStakingData.stakeListSum).toFixed(7));
              setData(val);
            };

            updateDataWithUSDT();
          }, [userStakingData]);

    return (
        <div
            style={{
                backgroundColor: customizer?.theme === "dark" && "rgb(37, 41, 60)",
                height: "100vh",
                padding: "20px",
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderRadius: "8px",
                    padding: "20px",
                    backgroundColor: customizer?.theme === "dark" ? "rgba(47, 51, 73, 0.95)" : "rgba(255, 255, 255, 0.95)",
                }}
            >
                <Box
                    className="actions-left"
                    sx={{ mr: 2, display: "flex", alignItems: "center" }}
                >
                    <IconButton color="inherit" sx={{ ml: -2.75 }}>
                        <LuMenu
                            style={{ fontSize: "1.5rem", color: customizer?.theme === "dark" ? "rgba(208, 212, 241, 0.78)" : "rgba(47, 43, 61, 0.78)" }}
                        />
                    </IconButton>
                </Box>
                <Box
                    sx={{
                        fontWeight: "700",
                        fontSize: "14px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "10px",
                        width: "100%",
                    }}
                >
                    {customizer?.theme == "dark" ? (
                        <img src={KGCNightLogo} width="170" height="auto" alt="brc-logo" />
                    ) : (
                        <img src={DayLogoKGC} width="170" height="auto" alt="brc-logo" />
                    )}
                </Box>
                <Box
                    className="actions-right"
                    sx={{ display: "flex", alignItems: "center" }}
                >
                    {customizer?.theme === "dark" ? (
                        <IconButton
                            onClick={themeChangeHandler}
                            className="cursor-pointer text-secondary"
                        >
                            <Icon.Sun />
                        </IconButton>
                    ) : (
                        <IconButton
                            onClick={themeChangeHandler}
                            className="cursor-pointer rounded-5"
                        >
                            <Icon.Moon />
                        </IconButton>
                    )}

                    <>
                        <UserDropdown />
                    </>
                </Box>
            </Box>

            <Card
                sx={{
                    marginTop: "2rem",
                    backgroundColor: customizer?.theme === "dark" ? "rgba(47, 51, 73, 0.95)" : "rgba(255, 255, 255, 0.95)",
                }}
            >
                <CardHeader
                    title={`TOTAL STAKING : $${parseFloat(data).toFixed(2) || 0}`}
                    titleTypographyProps={{ sx: { mb: [2, 0] } }}
                    sx={{
                        backgroundColor: customizer?.theme === "dark" ? "rgba(47, 51, 73, 0.95)" : "rgba(255, 255, 255, 0.95)",
                        py: 2,
                        flexDirection: ["column", "row"],
                        "& .MuiCardHeader-action": { m: 0 },
                        alignItems: ["flex-start", "center"],
                        fontWeight:700
                    }}
                />

                {/* <DataGrid
                    sx={{
                        "& .MuiDataGrid-columnHeaders": {
                            backgroundColor: customizer?.theme === "dark" ? "rgb(74, 80, 114)" : "rgb(246, 246, 247)",
                            color: customizer?.theme === "dark" ? "rgba(208, 212, 241, 0.68) !important" : "rgba(47, 43, 61, 0.78)",
                            fontWeight: "700 !important",
                        },
                        backgroundColor: customizer?.theme === "dark" ? "rgba(47, 51, 73, 0.95)" : "rgba(255, 255, 255, 0.95)",
                        color: "rgba(208, 212, 241, 0.68) !important",
                        fontWeight: "700 !important",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        fontSize: "0.9125rem",
                        "& .MuiDataGrid-pagination": {
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }
                    }}
                    initialState={{
                        pagination: {
                            paginationModel: { pageSize: 10, page: 0 },
                        },
                    }}
                    autoHeight
                    pagination
                    rows={formattedData}
                    rowHeight={62}
                    pageSizeOptions={[]}
                    columns={columns}
                    disableRowSelectionOnClick
                    // paginationMode="server"
                    onPaginationModelChange={(newPage) =>
                        setPaginationModel((prev) => ({ ...prev, page: newPage?.page + 1 }))
                    }
                    rowCount={userStakingData?.paginate?.totalItems || 0}
                /> */}
            </Card>
        </div>
    );
}
