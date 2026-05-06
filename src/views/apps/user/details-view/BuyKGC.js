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

const BuyKGCDetails = ({values}) => {
  const [params, setParams] = useState({ limit: 10, page: 1,type:"buy" });
  const [data, setData] = useState([]);

  const dispatch = useDispatch();
  const { id } = useParams();

  const { userSaleLoading, userSaleData, userSaleError } = useSelector(
    (store) => store.users.usersReducer
  );
  console.log("userSaleData",userSaleData)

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
      cell: (row) => (row.userId?.userName ? row.userId?.userName : "-"),
    },
    {
      name: `Amount ${CURRENCY_SYMBOL}`,
      selector: "amount",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.amount ? Number(row?.amount)?.toFixed(ROUND_OFF_TO) : "-"}
          </div>
        );
      },
    },

  ];
  useEffect(() => {
    dispatch(getUserSellKGCList({ params, userId: id }));
  }, [dispatch, id, params,values]);
  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!userSaleData) return;
      const newData = await Promise.all(
        userSaleData.data.map(async (e) => {
          const val = await kgcToUSDT(Number(e.amount).toFixed(7));
          return { ...e, amount: val };
        })
      );
      setData(newData);
    };

    updateDataWithUSDT();
  }, [userSaleData]);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Buy BRC</CardTitle>
      </CardHeader>
      <CardBody>
        {userSaleError ? (
          <p className="text-danger">Something went wrong! Please try again</p>
        ) : (
          <DataTable
            data={data || []}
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

export default BuyKGCDetails;
