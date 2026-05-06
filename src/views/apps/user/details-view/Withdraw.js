import React, { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Button, Col } from "reactstrap";
import DataTable from "react-data-table-component";
import { useDispatch, useSelector } from "react-redux";
import { history } from "../../../../history";
import { useParams } from "react-router-dom";
import { getUserRewardsList, getUserWithdrawList } from "../../../../redux/actions/users/usersActions";
import { capitalizeUnderScoreWords } from "../../../../extensions/utils/util-functions";
import dayjs from "dayjs";
import TablePaginationActions from "../../../../components/Pagination";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../../../helpers/constant";
import { kgcToUSDT } from "../../../../contract/staking";

const WithdrawDetails = () => {
  const [params, setParams] = useState({ limit: 10, page: 1 });
  const [data, setData] = useState([]);
  const [totalWithdrawalSum, setTotalWithdrawalSum] = useState(0)


  const dispatch = useDispatch();
  const { id } = useParams();

  const { userWithdrawLoading, userWithdrawData, userWithdrawError } = useSelector(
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
    dispatch(getUserWithdrawList({ params, userId: id }));
  }, [dispatch, id, params]);
  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!userWithdrawData) return;
      const newData = await Promise.all(
        userWithdrawData.data.map(async (e) => {
          const val = await kgcToUSDT(Number(e.amount).toFixed(7));
          return { ...e, amount: val };
        })
      );
      setData(newData);
    };

    const updateTotalWithdrawalSumWithUSDT = async () => {
      if (!userWithdrawData) return;
      const totalWithdraw = await kgcToUSDT(Number(userWithdrawData?.totalWithdrawalSum).toFixed(7));
      setTotalWithdrawalSum(totalWithdraw)
    }
    updateTotalWithdrawalSumWithUSDT()
    updateDataWithUSDT();
  }, [userWithdrawData]);
  return (
    <Card>

      <CardHeader sx={{ display: "flex", justifyContent: "space-between" }}>
        <CardTitle>Withdraw</CardTitle>
        <CardTitle>Total Withdraw : {totalWithdrawalSum} </CardTitle>

      </CardHeader>
      <CardBody>
        {userWithdrawError ? (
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
            progressPending={userWithdrawLoading}
            paginationComponent={(props) => (
              <TablePaginationActions
                {...props}
                {...userWithdrawData?.paginate}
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

export default WithdrawDetails;
