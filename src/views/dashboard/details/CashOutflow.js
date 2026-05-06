import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Col,
  // Button,
  // Modal,
  // ModalHeader,
  // ModalBody,
  // ModalFooter,
} from "reactstrap";
import DataTable from "react-data-table-component";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import TablePaginationActions from "../../../components/Pagination";
import { getOtherRewards } from "../../../redux/actions/other-rewards/otherRewardsActions";
import dayjs from "dayjs";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../../helpers/constant";
import { kgcToUSDC } from "../../../helpers/common";
import { capitalizeUnderScoreWords } from "../../../extensions/utils/util-functions";
import DateTimeFilter from "../../../components/DateTimeFilter";
import { Box, InputAdornment, MenuItem, TextField } from "@mui/material";
import { kgcToUSDT } from "../../../contract/staking";
import moment from "moment";

const CashOutflowPage = () => {
  const dispatch = useDispatch();
  const otherRewards = useSelector((store) => store.otherRewards);
  const customizer = useSelector((state) => state.customizer.customizer);

  const {
    otherGiftRewardsLoading,
    otherGiftRewardsData,
    otherGiftRewardsError,
  } = otherRewards;
  //states
  // const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  // const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    search: null,
    startDate: null,
    endDate: null,
    type: "all",
  });
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!otherGiftRewardsData?.rewards?.levelBonusData) {
        setData([])
      } else {
        const newData = await Promise.all(
          otherGiftRewardsData?.rewards?.levelBonusData?.map(async (e) => {
            try {
              const val = await kgcToUSDT(Number(e.stakingAmount).toFixed(7));
              const valAmount = await kgcToUSDT(Number(e.amount).toFixed(7));
              return { ...e, stakingAmount: val, amount: valAmount };
            } catch (error) {
              console.error("Error converting amount:", error);
              return e; // Return the original object if conversion fails
            }
          })
        );
        setData(newData);
      }
    };

    updateDataWithUSDT();
  }, [otherGiftRewardsData]);
  console.log("otherGiftRewardsData",otherGiftRewardsData)

  useEffect(() => {
    const updateTotalWithUSDT = async () => {
      if (!otherGiftRewardsData) return;
      const newData = await Promise.all(
        await kgcToUSDT(Number(otherGiftRewardsData?.rewards?.totalAmount))
      );
      setTotal(newData);
    };

    updateTotalWithUSDT();
  }, [otherGiftRewardsData]);

  useEffect(() => {
    dispatch(
      getOtherRewards({
        ...params,
        type: params.type === "all" ? null : params.type,
      })
    );
  }, [dispatch, params]);

  const columns = [
    {
      name: "Date",
      selector: "date",
      sortable: true,
      // format: (row) => dayjs(row?.date).format("DD-MMM-YYYY"),
      cell: (row) => {
              return (
                <div>
                  {row?.date
                    ? moment(row?.date).subtract(5, 'hours').format("DD-MMM-YYYY hh:mm:ss A")
                    : "-"}
                </div>
              );
            },
    },
    {
      name: <div className="">{`Staking Amount ${CURRENCY_SYMBOL}`}</div>,
      selector: "stakingAmount",
      sortable: true,
      width: "200px",
      cell: (row) => Number(row?.stakingAmount).toFixed(ROUND_OFF_TO) || "-",
    },
    {
      name: "Bonus Type",
      selector: "type",
      sortable: true,
      cell: (row) => capitalizeUnderScoreWords(row?.type),
    },
    {
      name: `Amount ${CURRENCY_SYMBOL}`,
      selector: "amount",
      sortable: true,
      cell: (row) => Number(row?.amount).toFixed(ROUND_OFF_TO),
    },
    {
      name: "Percentage",
      selector: "percent",
      sortable: true,
      cell: (row) => <>{row?.percent || "-"}</>,
    },
    // {
    //   name: "Status",
    //   selector: "status",
    //   sortable: true,
    //   center: true,
    //   cell: (row) => (
    //     <div
    //       className={`d-flex bg-${
    //         row?.status === "active"
    //           ? "success"
    //           : row?.status === "inactive"
    //           ? "danger"
    //           : "none"
    //       } rounded text-white w-75 justify-content-center`}
    //       style={{ padding: "5px" }}
    //     >
    //       {capitalizeWords(row?.status) ?? "-"}
    //     </div>
    //   ),
    // },
  ];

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
          <TextField
            name="select"
            select
            size="small"
            // fullWidth
            sx={{ height: "40px", width: "250px" }}
            className="border border-text rounded-sm"
            value={params.type}
            onChange={(e) => {
              setParams((p) => ({
                ...p,
                type: e?.target?.value?.toLowerCase(),
              }));
            }}
            label="Bonus Type"
            placeholder="Bonus Type"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Icon.Gift size={12} />
                </InputAdornment>
              ),
            }}
          >
            {["all", "income_level", "leadership", "instant_bonus","staking_reward"]?.map(
              (option) => (
                <MenuItem key={option} value={option?.toLocaleLowerCase()}>
                  {capitalizeUnderScoreWords(option)}
                </MenuItem>
              )
            )}
          </TextField>
          <DateTimeFilter setParams={setParams} params={params} />
        </Box>
      </Col>

      <Card>
        <CardHeader>
          <CardTitle className="d-flex justify-content-between w-100">
            <div>Cash Outflow</div>
            <div>
              Total Amount : {total}
              {/* Total Amount : {otherGiftRewardsData?.rewards?.totalAmount}{" "} */}
              {CURRENCY_SYMBOL}
            </div>
          </CardTitle>
        </CardHeader>
        <CardBody>
          {otherGiftRewardsError ? (
            <p className="text-danger text-bold-600 h4">
              Something went wrong! Please try again later.{" "}
            </p>
          ) : (
            <DataTable
              data={data || []}
              columns={columns}
              noHeader
              pagination
              paginationServer
              onChangePage={(page) => {
                setParams((p) => ({ ...p, page }));
              }}
              progressPending={otherGiftRewardsLoading}
              paginationComponentOptions={{ noRowsPerPage: true }}
              theme={customizer?.theme}
              paginationComponent={(props) => (
                <TablePaginationActions
                  {...props}
                  {...otherGiftRewardsData?.paginate}
                  theme={customizer?.theme}
                />
              )}
            />
          )}
        </CardBody>
      </Card>

      {/* -------/Modals/------- */}
      {/* <Modal
        isOpen={Boolean(isStatusModalOpen)}
        toggle={() => setIsStatusModalOpen(false)}
        className="modal-dialog-centered"
      >
        <ModalHeader
          toggle={() => setIsStatusModalOpen(false)}
          className={
            // isStatusModalOpen?.status === "active" ? "bg-danger" : "bg-success"
            "bg-warning"
          }
        >
          Confirmation
        </ModalHeader>
        <ModalBody className="d-flex flex-column align-items-center justify-content-center">
          <Icon.AlertTriangle size={50} className="text-warning" />
          <p>
            {` Are you sure to change status of
              ${isStatusModalOpen?.name} to `}
            <b>
              {isStatusModalOpen?.status === "active" ? "banned" : "active"}
              {"? "}
            </b>
          </p>
        </ModalBody>
        <ModalFooter>
          <Button
            color="primary"
            onClick={() => {
              setIsStatusModalOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            color={
              // isStatusModalOpen?.status === "active" ? "danger" : "success"
              "warning"
            }
            onClick={() => {
              dispatch(
                updateUserStatus({
                  id: isStatusModalOpen._id,
                  body: {
                    status:
                      isStatusModalOpen.status === "active"
                        ? "banned"
                        : "active",
                  },
                  persistedParams: params,
                })
              );
              setIsStatusModalOpen(false);
            }}
          >
            {isStatusModalOpen?.status === "active" ? "Ban" : "Activate"}
          </Button>
        </ModalFooter>
      </Modal> */}
    </>
  );
};

export default CashOutflowPage;
