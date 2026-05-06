import React, { useEffect, useState, useCallback } from "react";
import {
  Media,
  Row,
  Col,
  Button,
  Container,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import * as Icon from "react-feather";
import { useParams, useHistory } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Rating from "@mui/material/Rating";
import Tooltip from "@mui/material/Tooltip";
import { Typography } from "@mui/material";

import {
  getSingleUserApi,
  getUserRewardsList,
  updateUserLevelIncomeRewardStatus,
  updateUserStatus,
  updateUserWithdrawStatus,
} from "../../../../redux/actions/users/usersActions";

import { capitalizeWords } from "../../../../extensions/utils/util-functions";
import { kgcBalance, kgcToUSDT } from "../../../../contract/staking";

const UserAccountTab = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const { id } = useParams();

  const {
    singleUserData,
    singleUserError,
    userRewardsData,
    userWithdrawData,
    userRewardsLoading,
  } = useSelector((state) => state.users.usersReducer) || {};

const UserData=singleUserData?.data
  const [updateStatusToggle, setUpdateStatusToggle] = useState(false);
  const [updateRewardStatusToggle, setUpdateRewardStatusToggle] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [userBalance, setUserBalance] = useState(0);
  const [totalUserRewardSum, setTotalUserRewardSum] = useState(0);
  const [totalWithdrawalSum, setTotalWithdrawalSum] = useState(0);

  const [params] = useState({
    page: history.location.search.slice(1) || 1,
    limit: 10,
    search: null,
    status: "all",
  });

  // Fetch User Info
  useEffect(() => {
    dispatch(getSingleUserApi({ id }));
  }, [dispatch, id, updateStatusToggle, updateRewardStatusToggle]);

  // Fetch Rewards
  useEffect(() => {
    dispatch(getUserRewardsList({ params, userId: id }));
  }, [dispatch, id]);

  // Fetch Wallet Balance
  useEffect(() => {
    const fetchBalance = async () => {
      if (UserData?.walletAddress) {
        const balance = await kgcBalance(UserData.walletAddress);
        const converted = await kgcToUSDT(balance);
        setUserBalance(converted);
      }
    };
    fetchBalance();
  }, [UserData?.walletAddress]);

  // Compute Reward/Withdrawal Sums
  useEffect(() => {
    const computeSums = async () => {
      if (userRewardsData?.totalUserRewardSum) {
        const total = await kgcToUSDT(Number(userRewardsData.totalUserRewardSum));
        setTotalUserRewardSum(total);
      }
      if (userWithdrawData?.totalWithdrawalWithContract) {
        const total = await kgcToUSDT(Number(userWithdrawData.totalWithdrawalWithContract));
        setTotalWithdrawalSum(total);
      }
    };
    computeSums();
  }, [userRewardsData, userWithdrawData]);

  const handleStatusToggle = (userId, currentStatus) => {
    dispatch(
      updateUserStatus({
        id: userId,
        body: { status: currentStatus === "active" ? "banned" : "active" },
        persistedParams: params,
      })
    );
    setIsStatusModalOpen(false);
    setUpdateStatusToggle(!updateStatusToggle);
  };

  const toggleUserField = useCallback(
    (field, value) => {
      const actions = {
        isWithdrawInactive: updateUserWithdrawStatus,
        isLevelIncomeInactive: updateUserLevelIncomeRewardStatus,
      };

      if (actions[field]) {
        dispatch(
          actions[field]({
            id: UserData._id,
            body: { status: !value },
          })
        );

        if (field === "isWithdrawInactive") {
          setUpdateStatusToggle((prev) => !prev);
        } else {
          setUpdateRewardStatusToggle((prev) => !prev);
        }
      }
    },
    [dispatch, UserData?._id]
  );

  const totalSellBalance =
    Number(totalUserRewardSum) - Number(totalWithdrawalSum) + Number(userBalance);

  if (singleUserError) {
    return (
      <Col className="text-danger">
        Something went wrong! Please try again later.
      </Col>
    );
  }


  return (
    <Row>
      <Col sm="12">
        <Media className="mb-2">
          <Media className="mr-2 my-25" left>
            <Media
              object
              src={UserData?.profilePicture || ""}
              alt="user profile image"
              height="84"
              width="84"
              className="users-avatar-shadow rounded"
            />
          </Media>
          <Media
            body
            className="mt-2 font-medium-1 text-bold-600 d-flex align-items-center"
            style={{ cursor: "pointer" }}
          >
            <a href={`https://dashboard.kgc.world/stake-history/?admin=${id}`} target="_blank" rel="noopener noreferrer">
              {capitalizeWords(UserData?.name) ?? "-"}
            </a>
            <Rating
              name="user-rank"
              defaultValue={UserData?.userRank ?? 0}
              size="small"
              readOnly
              sx={{ color: "#faaf00 !important", mx: 1 }}
              max={7}
            />
          </Media>
        </Media>
      </Col>

      <Container>
        <Row>
          <Col md={6} className="my-2"><b>User Name</b><br />{UserData?.userName ?? "-"}</Col>
          <Col md={6} className="my-2"><b>Name</b><br />{capitalizeWords(UserData?.name) ?? "-"}</Col>
          <Col md={6} className="my-2"><b>Email</b><br />{UserData?.email ?? "-"}</Col>
          <Col md={6} className="my-2"><b>Status</b><br />{capitalizeWords(UserData?.status) ?? "-"}</Col>
          <Col md={6} className="my-2"><b>Email Verified</b><br />
            {UserData?.emailVerified ? (
              <Icon.CheckCircle className="text-success" />
            ) : (
              <Icon.XCircle className="text-danger" />
            )}
          </Col>
          <Col md={6} className="my-2"><b>Wallet Address</b><br />{UserData?.walletAddress ?? "-"}</Col>
          <Col md={6} className="my-2"><b>Referred By</b><br /> <a href={`/users/user-details/${UserData?.referredBy?._id}`}  target="_blank"  >{UserData?.referredBy?.userName ?? "-"}</a></Col>

          <Col md={6} className="my-2">
            <b>User Status Change</b><br />
            {UserData?.status === "active" ? (
              <Tooltip title="Mark as Banned">
                <Icon.ToggleRight
                  size={25}
                  className="text-success cursor-pointer"
                  onClick={() => setIsStatusModalOpen(UserData)}
                />
              </Tooltip>
            ) : (
              <Tooltip title="Mark as Active">
                <Icon.ToggleLeft
                  size={25}
                  className="text-danger cursor-pointer"
                  onClick={() => setIsStatusModalOpen(UserData)}
                />
              </Tooltip>
            )}
          </Col>

          <Col md={6} className="my-2">
            <b>Withdraw Status</b><br />
            <Tooltip title={UserData?.isWithdrawInactive ? "Mark as Active" : "Mark as Inactive"}>
              {UserData?.isWithdrawInactive ? (
                <Icon.ToggleLeft
                  size={25}
                  className="text-danger cursor-pointer"
                  onClick={() => toggleUserField("isWithdrawInactive", UserData?.isWithdrawInactive)}
                />
              ) : (
                <Icon.ToggleRight
                  size={25}
                  className="text-success cursor-pointer"
                  onClick={() => toggleUserField("isWithdrawInactive", UserData?.isWithdrawInactive)}
                />
              )}
            </Tooltip>
          </Col>

          <Col md={6} className="my-2">
            <b>Level Income Reward Status</b><br />
            <Tooltip title={UserData?.isLevelIncomeInactive ? "Mark as Active" : "Mark as Inactive"}>
              {UserData?.isLevelIncomeInactive ? (
                <Icon.ToggleLeft
                  size={25}
                  className="text-danger cursor-pointer"
                  onClick={() => toggleUserField("isLevelIncomeInactive", UserData?.isLevelIncomeInactive)}
                />
              ) : (
                <Icon.ToggleRight
                  size={25}
                  className="text-success cursor-pointer"
                  onClick={() => toggleUserField("isLevelIncomeInactive", UserData?.isLevelIncomeInactive)}
                />
              )}
            </Tooltip>
          </Col>

          <Col md={6} className="my-2"><b>BRC Balance</b><br />{`${parseFloat(userBalance).toFixed(4)} $`}</Col>
          <Col md={6} className="my-2">
            <b>Available Total Sell Balance</b><br />
            {userRewardsLoading ? "Loading..." : `${parseFloat(totalSellBalance).toFixed(4)} $`}
          </Col>
        </Row>
      </Container>

      {/* Modal for Status Change */}
      <Modal
        isOpen={!!isStatusModalOpen}
        toggle={() => setIsStatusModalOpen(false)}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={() => setIsStatusModalOpen(false)} className="bg-warning">
          Confirmation
        </ModalHeader>
        <ModalBody className="text-center">
          <Icon.AlertTriangle size={50} className="text-warning" />
          <p>
            Are you sure to change status of <b>{isStatusModalOpen?.name ?? "this user"}</b> to
            <b> {isStatusModalOpen?.status === "active" ? "banned" : "active"}?</b>
          </p>
          <Typography variant="caption" className={`text-${isStatusModalOpen?.status === "active" ? "warning" : "success"}`}>
            {isStatusModalOpen?.status === "active"
              ? "Banning this account will deactivate all active stakings and remove rank."
              : "Unbanning this account will activate all active stakings and resume rank."}
          </Typography>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={() => setIsStatusModalOpen(false)}>
            Cancel
          </Button>
          <Button color="warning" onClick={() => handleStatusToggle(isStatusModalOpen._id, isStatusModalOpen.status)}>
            {isStatusModalOpen?.status === "active" ? "Ban" : "Activate"}
          </Button>
        </ModalFooter>
      </Modal>
    </Row>
  );
};

export default UserAccountTab;
