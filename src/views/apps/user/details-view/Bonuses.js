import React, { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Button, Col } from "reactstrap";
import DataTable from "react-data-table-component";
import { useDispatch, useSelector } from "react-redux";
import { history } from "../../../../history";
import { useParams } from "react-router-dom";
import { getUserRewardsList } from "../../../../redux/actions/users/usersActions";
import { capitalizeUnderScoreWords, capitalizeWords } from "../../../../extensions/utils/util-functions";
import dayjs from "dayjs";
import TablePaginationActions from "../../../../components/Pagination";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../../../helpers/constant";
import { kgcToUSDT } from "../../../../contract/staking";
import { Box, InputAdornment, MenuItem, TextField } from "@mui/material";
import * as Icon from "react-feather";
import DateTimeFilter from "../../../../components/DateTimeFilter";

const BonusesDetails = () => {
  const [params, setParams] = useState({
    limit: 10, page: 1, rewardPercentage: null, 
    startDate: null,
    endDate: null,
    search: "all",
    type:"all"
  });
  const [data, setData] = useState([]);
  const [totalUserRewardSum, setTotalUserRewardSum] = useState(0)
  const [totalWithdrawalSum, setTotalWithdrawalSum] = useState(0)
  const dropdownOptions = ["all", "50", "10", "5", "3", "2", "1"];
  const typedropdownOptions = ["all", "Incom Reward", "Staking"];

  const dispatch = useDispatch();
  const { id } = useParams();

  const { userRewardsLoading, userRewardsData, userWithdrawData, userRewardsError } = useSelector(
    (store) => store.users.usersReducer
  );

  const customizer = useSelector((state) => state.customizer.customizer);

  const columns = [
    {
      name: "Reward Percentage %",
      selector: "rewardPercentage",
      cell: (row) => row?.rewardPercentage ? row?.rewardPercentage : "0.40" || "-",
    },
    {
      name: "UserName",
      selector: "userName",
      cell: (row) => row?.stakeId ? row?.stakeId?.userId?.userName : "-",
    },
    {
      name: "Bonus Type",
      selector: "type",
      sortable: true,
      cell: (row) => row.type ? capitalizeUnderScoreWords(row.type) : "Stake Bonus",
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
    {
      name: "Date",
      format: (row) => dayjs(row.createdAt).format("DD-MMM-YYYY"),
      selector: "createdAt",
      sortable: true,
    },
  ];
  useEffect(() => {
    dispatch(getUserRewardsList({
      params,
      search: params.search === "date range" ? null : params.search,
      userId: id
    }));
  }, [dispatch, id, params]);

  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!userRewardsData) return;
      const newData = await Promise.all(
        userRewardsData.data.map(async (e) => {
          const val = await kgcToUSDT(Number(e.amount).toFixed(7));
          return { ...e, amount: val };
        })
      );
      setData(newData);
    };

    const updateTotalUserRewardSumWithUSDT = async () => {
      if (!userRewardsData) return;
      const totalWithdraw = await kgcToUSDT(Number(userRewardsData?.totalUserRewardSum).toFixed(7));
      setTotalUserRewardSum(totalWithdraw)
    }
    updateTotalUserRewardSumWithUSDT()

    const updateTotalWithdrawalSumWithUSDT = async () => {
      if (!userWithdrawData) return;
      const totalWithdraw = await kgcToUSDT(Number(userWithdrawData?.totalWithdrawalWithContract).toFixed(7));
      setTotalWithdrawalSum(totalWithdraw)
    }
    updateTotalWithdrawalSumWithUSDT()

    updateDataWithUSDT();
  }, [userRewardsData, userWithdrawData]);
  return (
    <Card>
      <Box sx={{ display: "flex", justifyContent: "end", width: "100%", marginTop: "1rem", gap: "30px" }} >
        <DateTimeFilter
          setParams={setParams}
          params={params}
          dropdownOptions={["all", "daily", "weekly", "monthly", "date range"]}
        />
        <TextField
          name="Select Type"
          select
          size="small"
          fullWidth
          sx={{ height: "40px", width: "20%" }}
          className="border border-text rounded-sm"
          value={params.type ?? "all"}
          onChange={(e) => {
            setParams((p) => ({
              ...p,
              type:
                e?.target?.value === "all"
                  ? null
                  : e?.target?.value,
            }));

          }}
          label="Select Type "
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Icon.Filter size={12} />
              </InputAdornment>
            ),
          }}
        >
          {typedropdownOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {capitalizeWords(option)}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          name="select"
          select
          size="small"
          fullWidth
          sx={{ height: "40px", width: "20%" }}
          className="border border-text rounded-sm"
          value={params.rewardPercentage ?? "all"}
          onChange={(e) => {

            setParams((p) => ({
              ...p,
              rewardPercentage:
                e?.target?.value?.toLowerCase() === "all"
                  ? "all"
                  : e?.target?.value?.toLowerCase(),
            }));

          }}
          label="Select Reward Percentage"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Icon.Filter size={12} />
              </InputAdornment>
            ),
          }}
        >
          {dropdownOptions.map((option) => (
            <MenuItem key={option} value={option?.toLocaleLowerCase()}>
              {capitalizeWords(option)}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <CardHeader sx={{ display: "flex", justifyContent: "space-between" }}>
        <CardTitle>Bonuses</CardTitle>
        <CardTitle>Total Bonuses : {totalUserRewardSum} </CardTitle>
        {
          params.rewardPercentage == null && (params.search=="all" || params.search==null) && params.type=="all" &&
          <CardTitle>Available Balance : {totalUserRewardSum && totalWithdrawalSum ? parseFloat(Number(totalUserRewardSum) - Number(totalWithdrawalSum)).toFixed(4) : 0} </CardTitle>
        }


      </CardHeader>
      <CardBody>
        {userRewardsError ? (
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
            progressPending={userRewardsLoading}
            paginationComponent={(props) => (
              <TablePaginationActions
                {...props}
                {...userRewardsData?.paginate}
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

export default BonusesDetails;
