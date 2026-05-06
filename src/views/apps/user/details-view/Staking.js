import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Button,
  Modal,
  ModalFooter,
  ModalHeader,
  ModalBody,
  Col,
} from "reactstrap";
import DataTable from "react-data-table-component";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { history } from "../../../../history";
import { useParams } from "react-router-dom";
import {
  getStakeHistory,
  getUserStakingList,
  updateStakeStatus,
} from "../../../../redux/actions/users/usersActions";
import Tooltip from "@mui/material/Tooltip";
// import { capitalizeWords } from "../../../../extensions/utils/util-functions";
import dayjs from "dayjs";
import TablePaginationActions from "../../../../components/Pagination";
import { ROUND_OFF_TO, CURRENCY_SYMBOL } from "../../../../helpers/constant";
import { kgcToUSDT } from "../../../../contract/staking";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import moment from 'moment'

const StakingDetails = () => {
  const [data, setData] = useState([]);
  const [isRewardsModalOpen, setIsRewardsModalOpen] = useState(false);
  const [params, setParams] = useState({ limit: 10, page: 1 });
  const [statusUpdate, setStatusUpdate] = useState('')
  const { userStakingLoading, userStakingData, userStakingError } = useSelector(
    (state) => state.users.usersReducer
  );
// console.log("userStakingData",userStakingData)
  const customizer = useSelector((state) => state.customizer.customizer);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const dispatch = useDispatch();
  const { id } = useParams();
  const handleStatusChange = (id, newStatus) => {
    setStatusUpdate(newStatus)
  }


  const columns = [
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
      name: "Staked At",
      selector: "createdAt",
      sortable: true,
      cell: (row) => {
        return (
          <div>
         { moment(row.createdAt).subtract(5, 'hours').format("DD-MMM-YYYY hh:mm:ss A") }
          </div>
        );
      },
    },
    {
      name: "Reward Percentage %",
      selector: "rewardPercentage",
      sortable: true,
      center: true,
      cell: (row, index) => <div>{row?.rewardPercentage || "-"} </div>,
    },

    {
      name: "Status",
      selector: "status",
      sortable: true,
      center: true,
      cell: (row) => (

        <Select
          value={row?.status || ""}
          onChange={(e)=>setIsStatusModalOpen(row,e.target.value)}
          sx={{
            color: "white",
            "& .MuiSvgIcon-root": { color: "white" },
            padding: "0px",height:"30px"
          }}
          className={`d-flex bg-${
            row?.status === "active" ? "success" : "danger"
          } rounded text-white w-[50px]  justify-content-center`}

        >
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">InActive</MenuItem>
        </Select>

      ),
    },
    {
      name: "Rewards",
      selector: "rewards",
      sortable: true,
      cell: (row, index) => (
        <Tooltip title="Gift details" arrow>
          <Icon.Gift
            size={18}
            className="text-warning cursor-pointer ml-1"
            onClick={() => setIsRewardsModalOpen(row)}
          />
        </Tooltip>
      ),
    },
  ];

  useEffect(() => {
    dispatch(getUserStakingList({ params, userId: id }));
  }, [dispatch, id, params]);

  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!userStakingData) return;
      const newData = await Promise.all(
        userStakingData.data.map(async (e) => {
          const val = await kgcToUSDT(Number(e.amount).toFixed(7));
          return { ...e, amount: val };
        })
      );
      setData(newData);
    };

    updateDataWithUSDT();
  }, [userStakingData]);
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Staking</CardTitle>
        </CardHeader>
        <CardBody>
          {userStakingError ? (
            <p className="text-danger">
              Something went wrong! Please try again.
            </p>
          ) : (
            <DataTable
              data={data || []}
              // data={detail}
              columns={columns}
              noHeader
              pagination
              paginationServer
              onChangePage={(page) => {
                setParams((p) => ({ ...p, page }));
              }}
              theme={customizer?.theme}
              progressPending={userStakingLoading}
              paginationComponentOptions={{ noRowsPerPage: true }}
              paginationComponent={(props) => (
                <TablePaginationActions
                  {...props}
                  {...userStakingData?.paginate}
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

       {/* -------/Modals/------- */}
       <Modal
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
            {` Are you sure to change Staking status
               to `}
            <b>
              {isStatusModalOpen?.status === "active" ? "InActive" : "Active"}
              {"? "}
            </b>
          </p>
          {isStatusModalOpen?.status === "active" ? <Typography variant="caption" className="text-warning">
            InActive this Staking will deactivate Staking Reward.
          </Typography> :
            <Typography variant="caption" className="text-success">
             Active this Staking will activate Staking Reward.
            </Typography>}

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
                updateStakeStatus({
                  id: isStatusModalOpen?._id,
                  body: {
                    status:
                      isStatusModalOpen.status === "active"
                        ? "inactive"
                        : "active",
                  },
                  persistedParams: params,
                })
              );
              setIsStatusModalOpen(false);
            }}
          >
            {isStatusModalOpen?.status === "active" ? "InActivate" : "Activate"}
          </Button>
        </ModalFooter>
      </Modal>

      {/* Modal */}
      {isRewardsModalOpen && (
        <GiftModal
          isOpen={isRewardsModalOpen}
          onClose={setIsRewardsModalOpen}
          theme={customizer?.theme}
        />
      )}
    </>
  );
};
export default StakingDetails;

const GiftModal = (props) => {
  const { isOpen, onClose, theme } = props;
  const { stakingHistoryData, stakingHistoryError, stakingHistoryLoading } =
    useSelector((state) => state.users.usersReducer);
  const [data, setData] = useState([]);
  const [tableFilter, setTableFilter] = useState({
    // status: "active",
    page: 1,
    limit: 10,
    // fromDate: "2024-02-03",
    // toDate: dayjs().format("YYYY-MM-DD"),
  });
  const dispatch = useDispatch();
  // api hit here
  useEffect(() => {
    dispatch(getStakeHistory({ params: tableFilter, stakeId: isOpen?._id }));
  }, [dispatch, isOpen._id, tableFilter]);

  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!stakingHistoryData) return;
      const newData = await Promise.all(
        stakingHistoryData?.data?.map(async (e) => {
          const val = await kgcToUSDT(Number(e.amount).toFixed(7));
          return { ...e, amount: val };
        })
      );
      setData(newData);
    };

    updateDataWithUSDT();
  }, [stakingHistoryData]);
  const giftColumns = [
    {
      name: `Reward Amount ${CURRENCY_SYMBOL}`,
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
      name: "Reward Date",
      selector: "createdAt",
      sortable: true,
      format: (row) => dayjs(row.createdAt).format("DD-MMM-YYYY"),
    },
  ];

  return (
    <Modal
      isOpen={Boolean(isOpen)}
      toggle={() => onClose(false)}
      className="modal-dialog-centered modal-lg"
    >
      <ModalHeader toggle={() => onClose(false)} className={"bg-success"}>
        Staking Rewards
      </ModalHeader>
      {stakingHistoryError ? (
        <p className="text-center text-danger text-bold-600">
          Something Went Wrong! Please try again later.
        </p>
      ) : (
        <ModalBody>
          <DataTable
            data={data}
            columns={giftColumns}
            noHeader
            pagination
            theme={theme}
            paginationServer
            onChangePage={(page) => {
              setTableFilter((p) => ({ ...p, page }));
            }}
            progressPending={stakingHistoryLoading}
            paginationComponentOptions={{ noRowsPerPage: true }}
            paginationComponent={(props) => (
              <TablePaginationActions
                {...props}
                {...stakingHistoryData?.paginate}
                theme={theme}
              />
            )}
          />
        </ModalBody>
      )}
      <ModalFooter>
        <Button
          color="danger"
          onClick={() => {
            onClose(false);
          }}
        >
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};
