import React, { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Button, Col } from "reactstrap";
import DataTable from "react-data-table-component";
import { useDispatch, useSelector } from "react-redux";
import { history } from "../../../../history";
import { useParams } from "react-router-dom";
import { getUserFundsTransferList, getUserRewardsList, getUserSellKGCList, getUserWithdrawList } from "../../../../redux/actions/users/usersActions";
import { capitalizeUnderScoreWords } from "../../../../extensions/utils/util-functions";
import dayjs from "dayjs";
import TablePaginationActions from "../../../../components/Pagination";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../../../helpers/constant";
import { kgcToUSDT } from "../../../../contract/staking";

const FundReceivedHistory = ({ activeTab }) => {
    const [params, setParams] = useState({ limit: 10, page: 1 });


    const dispatch = useDispatch();
    const { id } = useParams();

    const { userFundsTransferLoading, userFundsTransferData, userFundsTransferError } = useSelector(
        (store) => store.users.usersReducer
    );

    const customizer = useSelector((state) => state.customizer.customizer);

    const columns = [
        {
            name: "Date",
            format: (row) => dayjs(row.createdAt).format("DD-MMM-YYYY"),
            selector: "createdAt",
            sortable: true,
        },
        {
            name: "fromUserId",
            selector: "fromUserId",
            sortable: true,
            cell: (row) => (row.fromUserId?.userName ? row.fromUserId?.userName : "-"),
        },
        {
            name: "toUserId",
            selector: "toUserId",
            sortable: true,
            cell: (row) => (row.toUserId?.userName ? row.toUserId?.userName : "-"),
        },
        {
            name: "Status",
            selector: "status",
            sortable: true,
            cell: (row) => (row.status ? row.status : "-"),
        },
        {
            name: `Amount ${CURRENCY_SYMBOL}`,
            selector: "amount",
            sortable: true,
            cell: (row) => {
                return (
                    <div>
                        {row?.transactionId ? Number(row?.transactionId?.fiatAmount)?.toFixed(ROUND_OFF_TO) : "-"}
                    </div>
                );
            },
        },

    ];
    useEffect(() => {
        if (activeTab == "8") {
            dispatch(getUserFundsTransferList({
                params: {
                    receive: true,
                    page: params.page,
                    limit: params.limit
                }, userId: id
            }));

        }
    }, [dispatch, id, params, activeTab]);

    return (
        <Card>
            <CardHeader sx={{ display: "flex", justifyContent: "space-between" }}>
                <CardTitle>Funds Transfer Records</CardTitle>
                <CardTitle>Total Funds Transfer : {userFundsTransferData?.totalFundsTransferSum || 0} </CardTitle>

            </CardHeader>
            <CardBody>
                {userFundsTransferError ? (
                    <p className="text-danger">Something went wrong! Please try again</p>
                ) : (
                    <DataTable
                        data={userFundsTransferData?.data || []}
                        columns={columns}
                        noHeader
                        pagination
                        theme={customizer?.theme}
                        paginationServer
                        onChangePage={(page) => {
                            setParams((p) => ({ ...p, page }));
                        }}
                        paginationComponentOptions={{ noRowsPerPage: true }}
                        progressPending={userFundsTransferLoading}
                        paginationComponent={(props) => (
                            <TablePaginationActions
                                {...props}
                                {...userFundsTransferData?.paginate}
                                theme={customizer?.theme}
                            />
                        )}
                    />
                )}
            </CardBody>
            {/* <Col className="d-flex justify-content-end flex-wrap mt-2" sm="12">
        <Button.Ripple color="warning" onClick={() => history.goBack()}>
          Back
        </Button.Ripple>
      </Col> */}
        </Card>
    );
};

export default FundReceivedHistory;
