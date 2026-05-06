import React, { useEffect } from 'react'
import { Card, CardBody, CardHeader, CardTitle, Button, Col } from "reactstrap";
import { getUserRankStatus } from '../../../../redux/actions/users/usersActions';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from "react-router-dom";
import { Box, Typography } from '@mui/material';

export default function RankStatus({ activeTab }) {
    const dispatch = useDispatch();
    const { id } = useParams();

    const { getuserRankLoading, getuserRankData, getuserRankError } = useSelector(
        (store) => store.users.usersReducer
    );

    const customizer = useSelector((state) => state.customizer.customizer);


    useEffect(() => {
        // if (activeTab == "9") {

        dispatch(getUserRankStatus({ userId: id }));
        // }
    }, [dispatch, id]);


    return (


        <Card>


            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "start",
                    mt: 4,
                    borderBottom: 1,
                }}
            >

                <h1>Rank Status</h1>

            </Box>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "start",
                    alignItems: "start",
                    mt: 4,
                    pb: 3,
                }}
            >

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        mt: 4,
                        pb: 3,
                        borderBottom: 1,
                    }}
                >
                    <Box>
                        <b>Self Business : $ </b>
                        {Number(getuserRankData?.data[0]?.selfBusiness?.value) * 900 || 0}

                    </Box>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        mt: 4,
                        pb: 3,
                        borderBottom: 1,
                    }}
                >
                    <Box>
                        <b>Direct Team Business: $ </b>
                        {Number(getuserRankData?.data[0]?.directBussiness
                            ?.value) * 900 || 0}

                    </Box>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        mt: 4,
                        pb: 3,
                        borderBottom: 1,
                    }}
                >
                    <Box>
                        <b>Total Team Business: $ </b>
                        {Number(getuserRankData?.data[0]?.totalTeamBusiness?.value) * 900 || 0}

                    </Box>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        mt: 4,
                        pb: 3,
                        borderBottom: 1,
                    }}
                >
                    <Box>
                        <b>Total Team Size: $ </b>
                        {Number(getuserRankData?.data[0]?.totalTeamSize?.value) || 0}

                    </Box>
                </Box>


            </Box>

        </Card>



    )
}
