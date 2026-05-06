import React, { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Button, Col } from "reactstrap";
import DataTable from "react-data-table-component";
import { useDispatch, useSelector } from "react-redux";
import { history } from "../../../../history";
import { useParams } from "react-router-dom";
import { getUserRewardsList, getUserSellKGCList, getUserWithdrawList } from "../../../../redux/actions/users/usersActions";
import { capitalizeUnderScoreWords } from "../../../../extensions/utils/util-functions";
import dayjs from "dayjs";
import TablePaginationActions from "../../../../components/Pagination";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../../../helpers/constant";
import { kgcToUSDT } from "../../../../contract/staking";

const BuyKGCToken = ({ activeTab }) => {
    const [params, setParams] = useState({ limit: 10, page: 1, type: "buy" });
    const [data, setData] = useState([]);

    const dispatch = useDispatch();
    const { id } = useParams();

    const { userSaleLoading, userSaleData, userSaleError } = useSelector(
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
            name: "UserName",
            selector: "userName",
            sortable: true,
            cell: (row) => (row.user?.userName ? row.user?.userName : "-"),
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
                         {row?.transaction ? Number(row?.transaction?.fiatAmount)?.toFixed(ROUND_OFF_TO) : "-"}
                    </div>
                );
            },
        },

    ];
    useEffect(() => {
        if (activeTab == "6") {
            dispatch(getUserSellKGCList({ params, userId: id }));
        }
    }, [dispatch, id, params,activeTab]);

    return (
        <Card>
            <CardHeader sx={{ display: "flex", justifyContent: "space-between" }}>
                <CardTitle>Sell BRC</CardTitle>
                <CardTitle>Total Sales : {userSaleData?.totalSellSum || 0} </CardTitle>

            </CardHeader>
            <CardBody>
                {userSaleError ? (
                    <p className="text-danger">Something went wrong! Please try again</p>
                ) : (
                    <DataTable
                        data={userSaleData?.data || []}
                        columns={columns}
                        noHeader
                        pagination
                        theme={customizer?.theme}
                        paginationServer
                        onChangePage={(page) => {
                            setParams((p) => ({ ...p, page }));
                        }}
                        paginationComponentOptions={{ noRowsPerPage: true }}
                        progressPending={userSaleLoading}
                        paginationComponent={(props) => (
                            <TablePaginationActions
                                {...props}
                                {...userSaleData?.paginate}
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

export default BuyKGCToken;
