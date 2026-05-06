import React, { useState, useEffect } from "react";
import { Card, CardBody, CardHeader, CardTitle, Col } from "reactstrap";
import DataTable from "react-data-table-component";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import * as Icon from "react-feather";

import TablePaginationActions from "../../../components/Pagination";
import { getStakingPageList } from "../../../redux/actions/staking-page/stakingPageActions";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../../helpers/constant";
import { capitalizeWords } from "../../../extensions/utils/util-functions";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import DateTimeFilter from "../../../components/DateTimeFilter";
import { Box, InputAdornment, MenuItem, TextField } from "@mui/material";
import { kgcToUSDT } from "../../../contract/staking";
import moment from "moment";

// Register pdfMake fonts
pdfMake.vfs = pdfFonts.pdfMake.vfs;

const CashInflowPage = () => {
  const dispatch = useDispatch();
  const allStaking = useSelector((store) => store.stakingPage);
  const customizer = useSelector((state) => state.customizer.customizer);

  const { stakingPageListLoading, stakingPageListData, stakingPageListError } =
    allStaking;

  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    search: null,
    startDate: null,
    endDate: null,
    status: "all",
  });
  useEffect(() => {
    dispatch(
      getStakingPageList({
        ...params,
        status: params.status === "all" ? null : params.status,
      })
    );
  }, [dispatch, params]);

  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!stakingPageListData?.data) {
        setData([]);
      } else {
        const newData = await Promise.all(
          stakingPageListData?.data?.map(async (e) => {
            const val = await kgcToUSDT(Number(e.amount).toFixed(7));
            return { ...e, amount: val };
          })
        );
        setData(newData);
      }
    };
    updateDataWithUSDT();
  }, [stakingPageListData]);

  useEffect(() => {
    const updateTotalWithUSDT = async () => {
      if (!stakingPageListData) return;
      const newData = await Promise.all(
        await kgcToUSDT(Number(stakingPageListData?.stakeListSum))
      );
      setTotal(newData);
    };

    updateTotalWithUSDT();
  }, [stakingPageListData]);

  const columns = [
    {
      name: `Amount ${CURRENCY_SYMBOL}`,
      selector: "amount",
      sortable: true,
      cell: (row, index) => (
        <div>
          {row?.amount ? Number(row?.amount).toFixed(ROUND_OFF_TO) : "-"}{" "}
        </div>
      ),
    },
    {
      name: "Start Date",
      selector: "createdAt",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.createdAt
              ? moment(row.createdAt).subtract(5, 'hours').format("DD-MMM-YYYY hh:mm:ss A")
              : "-"}
          </div>
        );
      },
      // format: (row) =>
      //   dayjs(row?.createdAt).add(5, "hour").format("DD-MMM-YYYY hh:mm:ss a"),
    },
    {
      name: "End Date",
      selector: "endDate",
      sortable: true,
      format: (row) => dayjs(row?.endDate).format("DD-MMM-YYYY"),
    },

    {
      name: "Status",
      selector: "status",
      sortable: true,
      center: true,
      cell: (row) => (
        <div
          className={`d-flex bg-${row?.status === "active" ? "success" : "danger"
            } rounded text-white w-75 justify-content-center`}
          style={{ padding: "5px" }}
        >
          {capitalizeWords(row?.status) || "-"}
        </div>
      ),
    },
  ];

  const handleDownloadPDF = () => {
    // Define content for PDF document
    const tableContent = stakingPageListData?.data?.map((item) => {
      return [
        { text: item.amount, fillColor: "#eeeeff" },
        { text: item.status, fillColor: "#eeeeff" },
      ];
    });

    const docDefinition = {
      content: [
        { text: "All Staking", style: "header" },
        {
          table: {
            headerRows: 1,
            widths: [200, 200],
            body: [
              [
                { text: "Stake Amount", fillColor: "#cccc" },
                { text: "Status", fillColor: "#cccc" },
              ],
              ...tableContent,
            ],
          },
        },
      ],
      styles: {
        header: {
          fontSize: 48,
          bold: true,
          margin: [0, 0, 0, 10],
        },
        tableHeader: {
          bold: true,
          alignment: "center",
          margin: [0, 5, 0, 5],
        },
      },
    };

    // Generate PDF document
    pdfMake.createPdf(docDefinition).open();
    //  pdfMake.createPdf(docDefinition).download("all-stakes.pdf");
  };

  return (
    <>
      <Col sm="12" className="d-flex justify-content-end g-2">
        <Box
          sx={{
            mb: 1,
            // maxWidth: 250,
            display: "flex",
            gap: 2,
            alignItems: "flex-start",
          }}
        >
          {" "}
          <TextField
            name="select"
            select
            size="small"
            // fullWidth
            sx={{ height: "40px", width: "200px" }}
            className="border border-text rounded-sm"
            value={params.status}
            onChange={(e) => {
              setParams((p) => ({
                ...p,
                status: e?.target?.value?.toLowerCase(),
              }));
            }}
            label="Status"
            placeholder="Status"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Icon.Power size={12} />
                </InputAdornment>
              ),
            }}
          >
            {["all", "active", "pending", "inactive"]?.map((option) => (
              <MenuItem key={option} value={option?.toLocaleLowerCase()}>
                {capitalizeWords(option)}
              </MenuItem>
            ))}
          </TextField>
          <DateTimeFilter setParams={setParams} params={params} />
        </Box>
      </Col>
      <Card>
        <CardHeader>
          <CardTitle className="d-flex justify-content-between w-100">
            <div>Cash Inflow</div>
            <div>
              Total Amount : {total} {CURRENCY_SYMBOL}
            </div>
          </CardTitle>{" "}
          <Icon.Download className="d-none" onClick={handleDownloadPDF}>
            download pdf
          </Icon.Download>
        </CardHeader>
        <CardBody>
          {stakingPageListError ? (
            <p className="text-danger text-bold-600 h4">
              Something went wrong! Please try again later.{" "}
            </p>
          ) : (
            <DataTable
              data={data ?? []}
              columns={columns}
              noHeader
              pagination
              paginationServer
              onChangePage={(page) => {
                setParams((p) => ({ ...p, page }));
              }}
              progressPending={stakingPageListLoading}
              paginationComponentOptions={{ noRowsPerPage: true }}
              theme={customizer?.theme}
              paginationComponent={(props) => (
                <TablePaginationActions
                  {...props}
                  {...stakingPageListData?.paginate}
                  theme={customizer?.theme}
                />
              )}
            />
          )}
        </CardBody>
      </Card>
    </>
  );
};

export default CashInflowPage;
