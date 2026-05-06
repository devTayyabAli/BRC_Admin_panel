import React, { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Input, Button } from "reactstrap";
import DataTable from "react-data-table-component";
import TablePaginationActions from "../../components/Pagination";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../helpers/constant";

// Import useDispatch to dispatch actions
import { useSelector, useDispatch } from "react-redux";
import { kgcToUSDT } from "../../contract/staking";
import { Box } from "@mui/material";
 import * as XLSX from "xlsx-js-style";
import { saveAs } from "file-saver";
import moment from "moment";
import { getStakeReward } from "../../redux/actions/dashboard/dashboardActions";
import api from "../../authServices/axios-config/api";


const TodayStakesTable = (props) => {
  // Your provided state structure

  const { setFindStakeByUser, findStakeByUser, params, setParams } = props;
  const [data, setData] = useState([]);
  const { stakeRewardsData, stakeRewardsLoading, stakeRewardsError } =
    useSelector((state) => state.dashboard);
  const [totalStakeAmount, setTotalStakeAmount] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false); // State for download progress

  const customizer = useSelector((state) => state.customizer.customizer);
  const dispatch = useDispatch(); // Initialize dispatch

  // Effect to fetch data when params or findStakeByUser changes
  useEffect(() => {
    dispatch(
      getStakeReward({
        ...params,
        search: params.search === "date range" ? null : params.search,
        userName: findStakeByUser,
      })
    );
  }, [params, findStakeByUser, dispatch]);

  // Effect to process and format data received from the API
  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!stakeRewardsData?.userStakeReward) return;
      const newData = await Promise.all(
        stakeRewardsData.userStakeReward.map(async (e) => {
          const stakeValue = await kgcToUSDT(Number(e.stakeAmount).toFixed(7));
          const rewardValue = await kgcToUSDT(
            Number(e.totalRewardAmount).toFixed(7)
          );
          return {
            ...e,
            userName: e.userName,
            date: moment(e.date).subtract(5, 'hours').format("DD-MMM-YYYY hh:mm:ss A"),
            stakeAmount: Number(stakeValue)?.toFixed(ROUND_OFF_TO),
            totalRewardAmount: Number(rewardValue)?.toFixed(ROUND_OFF_TO),
          };
        })
      );
      setData(newData);
    };

    const updateTotalStakeAmount = async () => {
      if (!stakeRewardsData?.totalStakeAmount) return;
      const totalStake = await kgcToUSDT(Number(stakeRewardsData.totalStakeAmount).toFixed(7));
      setTotalStakeAmount(totalStake);
    };

    updateTotalStakeAmount();
    updateDataWithUSDT();
  }, [stakeRewardsData]);




const handleDownload = async () => {
  if (!stakeRewardsData?.paginate?.totalPages) {
    return stakeRewardsData?.userStakeReward || [];
  }
  setIsDownloading(true);

  let newParms = params;

  try {
    newParms.limit = stakeRewardsData.paginate.totalItems;
    let payload = {
      ...newParms, // Includes your limit, search, dates, etc.
      search: params.search === "date range" ? null : params.search,
      userName: findStakeByUser,
    };
    const { data, status } = await api.get(`/admin/today-stake-reward`, { params: payload });

    const allStakeData = data?.userStakeReward;

    if (!allStakeData || allStakeData.length === 0) {
      alert("No data available to download.");
      setIsDownloading(false); // Important: stop loading on return
      return;
    }

    // --- 1. Calculate totals while processing data ---
    let totalStakeAmount = 0;
    let totalRewardAmount = 0;

    const processedData = await Promise.all(
      allStakeData.map(async (e) => {
        const stakeValue = await kgcToUSDT(Number(e.stakeAmount).toFixed(7));
        const rewardValue = await kgcToUSDT(Number(e.totalRewardAmount).toFixed(7));

        // Add to totals
        totalStakeAmount += Number(stakeValue) || 0;
        totalRewardAmount += Number(rewardValue) || 0;

        return {
          "User Name": e.userName || "-",
          "Date": e.date ? moment(e.date).subtract(5, 'hours').format("DD-MMM-YYYY hh:mm:ss A") : "-",
          [`Stake Amount ${CURRENCY_SYMBOL}`]: Number(stakeValue)?.toFixed(ROUND_OFF_TO) || "-",
          [`Reward Amount ${CURRENCY_SYMBOL}`]: Number(rewardValue)?.toFixed(ROUND_OFF_TO) || "-",
        };
      })
    );

    const ws = XLSX.utils.json_to_sheet(processedData);

    // --- 2. Style Headers and Set Column Widths ---
    ws["!cols"] = [
      { wch: 20 }, // "User Name"
      { wch: 25 }, // "Date"
      { wch: 20 }, // "Stake Amount"
      { wch: 22 }, // "Reward Amount"
    ];

    const headerCells = ["A1", "B1", "C1", "D1"];
    headerCells.forEach((cell) => {
      ws[cell].s = {
        font: { bold: true },
        alignment: { horizontal: "center", vertical: "center" },
      };
    });

    // --- 3. Add and Style the Total Row ---
    const totalRowNumber = processedData.length + 2;
    XLSX.utils.sheet_add_aoa(
      ws,
      [[ "Total Stakes", null, totalStakeAmount.toFixed(ROUND_OFF_TO),null ]],
      { origin: -1 } // Appends to the end
    );

    // Style the total row cells
    const totalRowStyle = { font: { bold: true } };
    ws[`A${totalRowNumber}`].s = totalRowStyle;
    ws[`C${totalRowNumber}`].s = totalRowStyle;
    // ws[`D${totalRowNumber}`].s = totalRowStyle;


    // --- 4. Merge Cells for the Total Label ---
    if (!ws["!merges"]) ws["!merges"] = [];
    ws["!merges"].push({
      s: { r: totalRowNumber - 1, c: 0 }, // start cell (row, col)
      e: { r: totalRowNumber - 1, c: 1 }, // end cell (row, col)
    });


    // --- 5. Generate and Download the File ---
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Stakes");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "Stakes_records.xlsx");

  } catch (error) {
    console.error("Failed to download Excel file:", error);
    alert("An error occurred while preparing the file for download.");
  } finally {
    setIsDownloading(false);
  }
};



  const columns = [
    // Your columns definition remains the same
    { name: `User Name`, selector: "userName", sortable: true, cell: (row) => <div>{row?.userName || "-"}</div> },
    { name: `Date`, selector: "date", sortable: true, cell: (row) => <div>{row?.date || "-"}</div> },
    { name: `Stake Amount ${CURRENCY_SYMBOL}`, selector: "stakeAmount", sortable: true, cell: (row) => <div>{row?.stakeAmount || "-"}</div> },
    { name: `Reward Amount ${CURRENCY_SYMBOL}`, selector: "totalRewardAmount", sortable: true, cell: (row) => <div>{row?.totalRewardAmount || "-"}</div> },
  ];

  return (
    <Card className="position-relative">
      <CardHeader style={{ minHeight: "45px", display: 'flex', justifyContent: 'space-between', alignItems: "center" }}>
        <CardTitle>{params?.search === "daily" ? "Today's" : params?.search === "weekly" ? "Weekly" : params?.search === "monthly" ? "Monthly" : params?.endDate && params?.startDate ? `${params?.startDate} to ${params?.endDate}` : params?.search} Stakes</CardTitle>
        <CardTitle>Total Stakes : {totalStakeAmount}</CardTitle>
      </CardHeader>
      <CardBody>
        <Box sx={{ display: 'flex', justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Button color="primary" onClick={handleDownload} disabled={isDownloading || stakeRewardsLoading || data?.length==0}>
            {isDownloading ? "Downloading..." : "Download Excel"}
          </Button>
          <Box>
            <Input
              placeholder="Search userName"
              onChange={(e) => {
                e.persist();
                setFindStakeByUser(() => e?.target?.value || null);
              }}
              value={findStakeByUser ?? ""}
            />
          </Box>
        </Box>

        {stakeRewardsError ? (
          <p className="text-danger text-bold-600 h4 pl-3">Something went wrong!</p>
        ) : (
          <DataTable
            data={data ?? []}
            columns={columns}
            noHeader
            pagination={Boolean(stakeRewardsData?.paginate)}
            theme={customizer?.theme}
            onChangePage={(page) => setParams((p) => ({ ...p, page }))}
            paginationServer // Important for server-side pagination
            paginationTotalRows={stakeRewardsData?.paginate?.total}
            progressPending={stakeRewardsLoading}
            paginationComponentOptions={{
              rowsPerPageText: 'Rows per page:',
              rangeSeparatorText: 'of',
              noRowsPerPage: false,
              selectAllRowsItem: false,
              selectAllRowsItemText: 'All'
            }}
            paginationComponent={(props) => (
              <TablePaginationActions
                {...props}
                onChangePage={(page) => setParams((p) => ({ ...p, page }))}
                rowCount={props.rowCount}
                {...stakeRewardsData?.paginate}
                theme={customizer?.theme}
              />
            )}
          />
        )}
      </CardBody>
    </Card>
  );
};

export default TodayStakesTable;