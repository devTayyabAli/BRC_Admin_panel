import React, { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, CardTitle, Button, Col, ModalFooter, ModalHeader, Modal, ModalBody } from "reactstrap";
import DataTable from "react-data-table-component";
import { useDispatch, useSelector } from "react-redux";
import { history } from "../../../../history";
import { useParams } from "react-router-dom";
// import { getUserStakingList } from "../../../../redux/actions/users/usersActions";
import dayjs from "dayjs";
import TablePaginationActions from "../../../../components/Pagination";
import { ROUND_OFF_TO, CURRENCY_SYMBOL } from "../../../../helpers/constant";
import { kgcToUSDC } from "../../../../helpers/common";
import { Rating, Tooltip, Typography } from "@mui/material";
import { kgcToUSDT } from "../../../../contract/staking";
import { getUserTeamDetails, updateUserStatus } from "../../../../redux/actions/users/usersActions";
import * as Icon from "react-feather";


const DirectReferrals = ({params, setParams }) => {
  const { userTeamLoading, userTeamData, userTeamError } = useSelector(
    (state) => state.users.usersReducer
  );
    const { id } = useParams();
    const dispatch = useDispatch();

  const customizer = useSelector((state) => state.customizer.customizer);
  const [data, setData] = useState([]);
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);


  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!userTeamData) return;
      const newData = await Promise.all(
        userTeamData?.data?.map(async (e) => {
          const val = await kgcToUSDT(Number(e.stakes[0]?.amount).toFixed(7));
          return { ...e, totalStakeAmount: val };
        })
      );
      setData(newData);
    };

    updateDataWithUSDT();
  }, [userTeamData]);
  const columns = [
    {
      name: "User Id",
      selector: "userId",
      sortable: true,
      cell: (row) => <Typography noWrap>{row?.user?._id ?? "-"}</Typography>,
    },
    {
      name: "User Name",
      selector: "userName",
      sortable: true,
      cell: (row) => (
        <Typography onClick={() => window.open("/users/user-details/" + row?.user?._id, "_blank")} style={{ cursor: "pointer" }} >{row?.user?.userName ?? "-"}</Typography>
      )
    },
    {
      name: "User Rank",
      selector: "userRank",
      sortable: true,
      center: true,
      cell: (row) => (
        <Rating
          name="size-small"
          defaultValue={row?.userRankStars ?? 0}
          size="small"
          readOnly
          sx={{ color: "#faaf00 !important", mx: 1 }}
          max={7}
        />
      ),
    },
    {
      name: "Referral Level",
      selector: "level",
      center: true,
    },
    {
      name: "Registration Date",
      selector: "registrationDate",
      center: true,
      format: (row) => dayjs(row?.user?.createdAt).format("DD-MMM-YYYY"),
    },
    {
      name: "Staking Date",
      selector: "activationDate",
      center: true,
      format: (row) => row?.stakes[0] ? dayjs(row?.stakes[0]?.createdAt).format("DD-MMM-YYYY"):"No date",

    },
    {
      name: `Staking Amount ${CURRENCY_SYMBOL}`,
      selector: "totalStakeAmount",
      center: true,
      cell: (row) =>
        row?.totalStakeAmount
          ? Number(row?.totalStakeAmount ?? "0").toFixed(ROUND_OFF_TO)
          : "-",
    },

    {
      name: "Status",
      selector: "status",
      sortable: true,
      center: true,
      cell: (row) => (
        <div
          className={`d-flex bg-${row?.user?.status === "active" ? "success" : "danger"
            } rounded text-white w-75 justify-content-center`}
          style={{ padding: "5px" }}
        >
          {row?.user?.status || "-"}
        </div>
      ),
    },

    {
          name: "Actions",
          selector: "",
          cell: (row) => (
            <div className="d-flex gap-1">

              {row?.user?.status === "active" ? (
                <Tooltip title="Mark as Banned" arrow>
                  <Icon.ToggleRight
                    size={18}
                    className="text-success cursor-pointer mr-1"
                    onClick={() => setIsStatusModalOpen(row)}
                  />
                </Tooltip>
              ) : (
                <Tooltip title="Mark as Active" arrow>
                  <Icon.ToggleLeft
                    size={18}
                    className="text-danger cursor-pointer mr-1"
                    onClick={() => setIsStatusModalOpen(row)}
                  />
                </Tooltip>
              )}
            </div>
          ),
        },


  ];

  const [total, setTotal] = useState(0);
  useEffect(() => {
    const updateTotalWithUSDT = async () => {
      if (!userTeamData) return;
      const newData = await Promise.resolve(
        await kgcToUSDT(Number(userTeamData?.totalBussiness).toFixed(7))
      );
      setTotal(newData);
    };

    updateTotalWithUSDT();
  }, [userTeamData]);

  
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>
            {`Referral Community: ${CURRENCY_SYMBOL}
            ${total ? Number(total)?.toFixed(ROUND_OFF_TO) : "0.00"}`}
          </CardTitle>
        </CardHeader>
        <CardBody>
          {userTeamError ? (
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
              theme={customizer?.theme}
              progressPending={userTeamLoading}
              paginationComponentOptions={{ noRowsPerPage: true }}
              paginationComponent={(props) => (
                <TablePaginationActions
                  onChangePage={(page) => {
                    setParams((p) => ({ ...p, page }));
                  }}
                  rowCount={props.rowCount}
                  {...userTeamData?.paginate}
                  theme={customizer?.theme}
                />
              )}
            />
          )}
        </CardBody>
        <Col className="d-flex justify-content-end flex-wrap mt-2" sm="12">
          <Button.Ripple color="warning" onClick={() => history.goBack()}>
            Back
          </Button.Ripple>
        </Col>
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
            {` Are you sure to change status
              ${
                isStatusModalOpen?.user?.name ? " of  " + isStatusModalOpen?.user?.name : ""
              } to `}
            <b>
              {isStatusModalOpen?.user?.status === "active" ? "banned" : "active"}
              {"? "}
            </b>
          </p>
         {isStatusModalOpen?.user?.status === "active" ? <Typography variant="caption" className="text-warning">
          Banning this account will deactivate all their active stakings and Rank will be removed.
          </Typography>:
          <Typography variant="caption" className="text-success">
          Un Banning this account will activate all their active stakings and Rank will be resumed.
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
                updateUserStatus({
                  id: isStatusModalOpen?.user._id,
                  body: {
                    status:
                      isStatusModalOpen?.user.status === "active"
                        ? "banned"
                        : "active",
                  },
                  persistedParams: params,
                })
              );
              setIsStatusModalOpen(false);
               dispatch(getUserTeamDetails({ params, userId: id }));
            }}
          >
            {isStatusModalOpen?.user?.status === "active" ? "Ban" : "Activate"}
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};
export default DirectReferrals;
