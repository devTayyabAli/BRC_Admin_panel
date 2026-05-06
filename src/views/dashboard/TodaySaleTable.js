import React, { useEffect, useState } from "react";
import { Button, Card, CardBody, CardHeader, CardTitle, Input } from "reactstrap";
import DataTable from "react-data-table-component";
import TablePaginationActions from "../../components/Pagination";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../helpers/constant";

import { useSelector } from "react-redux";
import { kgcToUSDT } from "../../contract/staking";
import { Box } from "@mui/material";
import dayjs from "dayjs";
import api from "../../authServices/axios-config/api";
import * as XLSX from "xlsx-js-style";
import { saveAs } from "file-saver";
import moment from "moment";

const TodaySaleTable = (props) => {
  const { setParams, params, setFindByUser, findSaleByUser } = props;
  const [data, setData] = useState([]);
  const { saleKGCData, saleKGCLoading, saleKGCError } =
    useSelector((state) => state.dashboard);
  // console.log("saleKGCData", saleKGCData);
  const [totalSaleAmount, setTotalSaleAmount] = useState(0)
  const [isDownloading, setIsDownloading] = useState(false);
  const customizer = useSelector((state) => state.customizer.customizer);
  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!saleKGCData) return;
      const newData = await Promise.all(
        saleKGCData?.salesData?.map(async (e) => {
          const stakeValue = await kgcToUSDT(Number(e.totalSaleAmount).toFixed(7));
          return {
            ...e,
            userName: e.userName,
            saleAmount: stakeValue,
          };
        })
      );
      setData(newData);
    };

    const updateTotalSaleAmount = async () => {
      if (!saleKGCData) return;
      const totalSaleAmount = await kgcToUSDT(Number(saleKGCData?.totalSaleAmount).toFixed(7));
      setTotalSaleAmount(totalSaleAmount)
    }
    updateTotalSaleAmount()
    updateDataWithUSDT();
  }, [saleKGCData]);


const handleDownload = async () => {
  if (!saleKGCData?.paginate?.totalPages) {
    return saleKGCData?.salesData || [];
  }
  setIsDownloading(true);

  let newParms = params;

  try {
    newParms.limit = saleKGCData.paginate.totalItems;
    let payload = {
      ...newParms,
      search: params.search === "date range" ? null : params.search,
      userName: findSaleByUser,
    };
    const { data, status } = await api.get(`admin/today-sale`, {
      params: payload,
    });

    const allStakeData = data?.salesData;

    if (!allStakeData || allStakeData.length === 0) {
      alert("No data available to download.");
      setIsDownloading(false);
      return;
    }

    // --- 1. Calculate total while processing data ---
    let totalSale = 0;
    const processedData = await Promise.all(
      allStakeData.map(async (e) => {
        const saleAmount = await kgcToUSDT(Number(e.totalSaleAmount).toFixed(7));
        totalSale += Number(saleAmount) || 0; // Add to total
        return {
          "User Name": e.userName || "-",
          Date: e.createdAtDubai
            ? moment(e.createdAtDubai).format("DD-MMM-YYYY hh:mm:ss A")
            : "-",
          [`Sale Amount ${CURRENCY_SYMBOL}`]:
            Number(saleAmount)?.toFixed(ROUND_OFF_TO) || "-",
        };
      })
    );

    const ws = XLSX.utils.json_to_sheet(processedData);

    // --- 2. Style Headers and Set Column Widths ---
    ws["!cols"] = [
      { wch: 20 }, // "User Name"
      { wch: 25 }, // "Date"
      { wch: 20 }, // "Sale Amount"
    ];

    const headerCells = ["A1", "B1", "C1"];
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
      [[`Total Sales`, null, totalSale.toFixed(ROUND_OFF_TO)]],
      { origin: -1 } // Appends to the end of the sheet
    );

    // Style the "Total Sales:" label
    ws[`A${totalRowNumber}`].s = {
      font: { bold: true },
    };
    // Style the total amount
    ws[`C${totalRowNumber}`].s = {
      font: { bold: true },
    };

    // --- 4. Merge Cells for the Total Label ---
    if (!ws["!merges"]) ws["!merges"] = [];
    ws["!merges"].push({
      s: { r: totalRowNumber - 1, c: 0 }, // start cell (row, col)
      e: { r: totalRowNumber - 1, c: 1 }, // end cell (row, col)
    });


    // --- 5. Generate and Download the File ---
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sales");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });
    saveAs(blob, "Sale_records.xlsx");
  } catch (error) {
    console.error("Failed to download Excel file:", error);
    alert("An error occurred while preparing the file for download.");
  } finally {
    setIsDownloading(false);
  }
};

  const columns = [
    {
      name: `User Name `,
      selector: "userName",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.userName
              ? row?.userName
              : "-"}
          </div>
        );
      },
    },
    {
      name: `Date `,
      selector: "createdAt",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.createdAtDubai
              ? dayjs(row?.createdAtDubai).format("DD-MMM-YYYY hh:mm:ss A")
              : "-"}
          </div>
        );
      },
    },
    {
      name: `Sale Amount ${CURRENCY_SYMBOL}`,
      selector: "saleAmount",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.saleAmount
              ? Number(row?.saleAmount)?.toFixed(ROUND_OFF_TO)
              : "-"}
          </div>
        );
      },
    },


  ];

  return (
    <Card className="position-relative">
      <CardHeader style={{ minHeight: "45px", display: 'flex', justifyContent: 'space-between', alignItems: "center" }}>
        <CardTitle>{params?.search == "daily" ? "Today's" : params?.search == "weekly" ? "Weekly" : params?.search == "monthly" ? "Monthly" : params?.endDate && params?.startDate ? `${params?.startDate} to ${params?.endDate}` : params?.search} Sales</CardTitle>
        <CardTitle>Total Sales : {totalSaleAmount}</CardTitle>
      </CardHeader>
      <CardBody>
        <Box sx={{ display: 'flex', justifyContent: "space-between", alignItems: "center" }} >
          <Box >
            <Button color="primary" onClick={handleDownload}

            disabled={isDownloading || saleKGCLoading || data?.length==0}
            >
               {isDownloading ? "Downloading..." : "Download Excel"}
            </Button>

          </Box>
          <Box >
            <Input
              placeholder="Search userName"
              onChange={(e) => {
                e.persist();
                setFindByUser(() => e?.target?.value || null);
              }}
              value={findSaleByUser ?? ""}
            />
          </Box>
        </Box>

        {saleKGCError ? (
          <p className="text-danger text-bold-600 h4 pl-3">
            Something went wrong! Please try again later.{" "}
          </p>
        ) : (
          <DataTable
            data={data ?? []}
            columns={columns}
            noHeader
            pagination={Boolean(saleKGCData?.paginate)}
            theme={customizer?.theme}
            onChangePage={(page) => {
              setParams((p) => ({ ...p, page }));
            }}
            paginationComponent={(props) => (
              <TablePaginationActions
                onChangePage={(page) => {
                  console.log(page);
                  setParams((p) => ({ ...p, page }));
                }}
                rowCount={props.rowCount}
                {...saleKGCData?.paginate}
                theme={customizer?.theme}
              />
            )}
            progressPending={saleKGCLoading}
          />
        )}

      </CardBody>
    </Card>
  );
};

export default TodaySaleTable;

