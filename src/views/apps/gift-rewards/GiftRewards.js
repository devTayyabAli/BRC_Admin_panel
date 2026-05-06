import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import DataTable from "react-data-table-component";
import * as Icon from "react-feather";
import { Button, InputAdornment, MenuItem, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import {
  changeGiftStatus,
  getAllGiftRewards,
} from "../../../redux/actions/gift-rewards/giftRewardsActions";
import { Avatar, Box } from "@mui/material";
import TablePaginationActions from "../../../components/Pagination";
import { capitalizeWords } from "../../../extensions/utils/util-functions";
import Rating from "@mui/material/Rating";
import DateTimeFilter from "../../../components/DateTimeFilter";

const GiftsRewardsDetails = () => {
  // Redux
  const dispatch = useDispatch();
  const customizer = useSelector((state) => state.customizer.customizer);
  const { giftRewardsLoading, giftRewardsData, giftRewardsError } = useSelector(
    (state) => state.giftRewards
  );
  //states
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    status: "all",
    search: null,
    startDate: null,
    endDate: null,
    starReward: "all",
  });

  // API hit on mount + pagination
  useEffect(() => {
    dispatch(
      getAllGiftRewards({
        ...params,
        status: params.status === "all" ? null : params.status,
        starReward:
          params.starReward === "all"
            ? null
            : params.starReward.split(" ").join("-"),
      })
    );
  }, [dispatch, params]);

  //Table Columns

  const columns = [
    {
      name: "User",
      selector: "user",
      cell: (row) => (
        <Box className="d-flex align-items-center" gap={1}>
          <Avatar src={row?.userId?.profilePicture} />
          <Box>{row.userId?.userName ?? "-"}</Box>
        </Box>
      ),
    },
    {
      name: "Star Reward",
      cell: (row) => (
        <Box>
          <Rating
            name="customized-10"
            defaultValue={Number(row?.rankId?.title[0])}
            max={7}
            color="warning"
            readOnly
            size="small"
          />
          {/* {row?.rankId?.title} */}
        </Box>
      ),
    },
    {
      name: "Gift",
      cell: (row) => <Box>{row?.giftId?.title ?? "-"}</Box>,
      center: true,
    },
    {
      name: "Amount ($)",
      cell: (row) => <Box>{row?.giftId?.amount ?? "-"}</Box>,
    },
    {
      name: "Date",
      cell: (row) => <div>{dayjs(row?.createdAt).format("DD-MMM-YYYY")}</div>,
    },
    {
      name: "Status",
      sortable: true,
      cell: (row) => (
        <Box
          className={` text-${
            row?.status === "accepted"
              ? "success"
              : row?.status === "pending"
              ? "warning"
              : "danger"
          } rounded-sm `}
          sx={{ padding: "2px", fontSize: 10 }}
        >
          {row?.status ? row?.status?.toUpperCase() : "-"}
        </Box>
      ),
    },
    {
      name: "Actions",
      selector: "",
      center: true,
      cell: (row) => {
        const isPending = row?.status === "pending";
        return (
          <Box className="d-flex" sx={{ width: "max-content", gap: 1 }}>
            <Button
              disabled={!isPending}
              size="small"
              variant="contained"
              color="success"
              sx={{
                fontSize: 10,
                width: "max-content",
                borderRadius: 1,
                p: "2px",
                mx: "2px",
                "&.Mui-disabled": {
                  color: customizer?.theme === "dark" && "#ffffff75 !important",
                },
              }}
              onClick={() => {
                row?.status === "pending" &&
                  setIsActionModalOpen({ ...row, action: "approve" });
              }}
              // startIcon={<Icon.ThumbsUp size={18} />}
            >
              Approve
            </Button>
            <Button
              size="small"
              variant="outlined"
              disabled={!isPending}
              color="error"
              sx={{
                fontSize: 10,
                width: "max-content",
                p: "2px",
                mx: "2px",
                "&.Mui-disabled": {
                  color: customizer.theme === "dark" && "#ffffff75 !important",
                },
              }}
              onClick={() =>
                row?.status === "pending" &&
                setIsActionModalOpen({ ...row, action: "reject" })
              }
              // startIcon={<Icon.ThumbsDown size={18} /> }
            >
              Reject
            </Button>
          </Box>
        );
      },
    },
  ];
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Gift Rewards</CardTitle>
          <Box className="d-flex" gap={2}>
            <TextField
              name="select"
              select
              size="small"
              // fullWidth
              sx={{ height: "40px", width: "200px" }}
              className="border border-text rounded-sm"
              value={params.starReward}
              onChange={(e) => {
                setParams((p) => ({
                  ...p,
                  starReward: e?.target?.value?.toLowerCase(),
                }));
              }}
              label="Star Rewards"
              placeholder="Star Rewards"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Icon.Star size={12} />
                  </InputAdornment>
                ),
              }}
            >
              {[
                "all",
                "1 star reward",
                "2 star reward",
                "3 star reward",
                "4 star reward",
                "5 star reward",
                "6 star reward",
                "7 star reward",
              ].map((option) => (
                <MenuItem key={option} value={option?.toLocaleLowerCase()}>
                  {capitalizeWords(option)}
                </MenuItem>
              ))}
            </TextField>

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
              {["all", "pending", "accepted", "rejected"].map((option) => (
                <MenuItem key={option} value={option?.toLocaleLowerCase()}>
                  {capitalizeWords(option)}
                </MenuItem>
              ))}
            </TextField>

            <DateTimeFilter setParams={setParams} params={params} />
          </Box>
        </CardHeader>
        <CardBody>
          {giftRewardsError ? (
            <p className="text-danger text-bold-600 h4">
              Something went wrong! Please try again later.{" "}
            </p>
          ) : (
            <DataTable
              data={giftRewardsData?.giftRequest || []}
              columns={columns}
              noHeader
              pagination
              progressPending={giftRewardsLoading}
              paginationServer
              theme={customizer?.theme}
              // onChangeRowsPerPage={(limit, page) => {
              //   setParams((p) => ({ page, limit }));
              // }}
              paginationRowsPerPageOptions={["5", "10", "20", "30"]}
              paginationTotalRows={giftRewardsData?.totalRecords}
              paginationComponent={(props) => (
                <TablePaginationActions
                  {...props}
                  onChangePage={(page, totalRows) => {
                    setParams((p) => ({ ...p, page }));
                  }} // next page number ,total rows
                  limit={params.limit}
                  // rowCount={giftRewardsData.rowCount}
                  rowCount={giftRewardsData?.giftRequest.length}
                  totalItems={giftRewardsData?.totalRecords}
                  hasPrevPage={giftRewardsData?.previous}
                  hasNextPage={giftRewardsData?.next}
                  currentPage={Number(giftRewardsData?.page)}
                  prevPage={
                    giftRewardsData?.previous
                      ? Number(giftRewardsData?.page) - 1
                      : 1
                  }
                  nextPage={
                    giftRewardsData?.next
                      ? Number(giftRewardsData?.page) + 1
                      : 0
                  }
                  // {...giftRewardsData?.paginate}
                  theme={customizer?.theme}
                />
              )}
            />
          )}
        </CardBody>
      </Card>

      {/* -------/Modal/------- */}
      {Boolean(isActionModalOpen) && (
        <ActionModal
          isOpenWithData={isActionModalOpen}
          onClose={setIsActionModalOpen}
          currentParams={params}
        />
      )}
    </>
  );
};

export default GiftsRewardsDetails;

const ActionModal = (props) => {
  const { isOpenWithData, onClose, currentParams } = props;
  const dispatch = useDispatch();
  return (
    <Modal
      isOpen={Boolean(isOpenWithData)}
      toggle={() => onClose(false)}
      className="modal-dialog-centered"
    >
      <ModalHeader
        toggle={() => onClose(false)}
        className={
          isOpenWithData?.action === "approve" ? "bg-success" : "bg-danger"
        }
      >
        {isOpenWithData?.action.toUpperCase()}
      </ModalHeader>
      <ModalBody className="d-flex flex-column align-items-center justify-content-center">
        <Icon.AlertTriangle size={50} className="text-warning" />
        <p>Are you sure to {capitalizeWords(isOpenWithData?.action)}?</p>
      </ModalBody>
      <ModalFooter>
        <Button
          variant="outlined"
          color="warning"
          onClick={() => {
            onClose(false);
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          color={isOpenWithData?.action === "approve" ? "success" : "error"}
          onClick={() => {
            dispatch(
              changeGiftStatus({
                id: isOpenWithData?._id,
                // params: currentParams,
                params: {
                  ...currentParams,
                  status:
                    currentParams.status === "all"
                      ? null
                      : currentParams.status,
                  starReward:
                    currentParams.starReward === "all"
                      ? null
                      : currentParams.starReward.split(" ").join("-"),
                },
                body: {
                  status:
                    isOpenWithData?.action === "approve"
                      ? "accepted"
                      : "rejected",
                },
              })
            );
            onClose(false);
          }}
        >
          Confirm
        </Button>
      </ModalFooter>
    </Modal>
  );
};
