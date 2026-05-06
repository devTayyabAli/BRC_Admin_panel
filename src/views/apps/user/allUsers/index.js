import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Button,
  Modal,
  Input,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import DataTable from "react-data-table-component";
import * as Icon from "react-feather";
import Tooltip from "@mui/material/Tooltip";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllUsersApi,
  updateUserStatus,
} from "../../../../redux/actions/users/usersActions";
import { history } from "../../../../history";
import TablePaginationActions from "../../../../components/Pagination";
import { Box, InputAdornment, MenuItem, TextField, Typography } from "@mui/material";
import { capitalizeWords } from "../../../../extensions/utils/util-functions";

const UsersTable = () => {
  const dispatch = useDispatch();
  const users = useSelector((store) => store.users.usersReducer);
  const customizer = useSelector((state) => state.customizer.customizer);

  const { allUsersLoading, allUsersData, allUsersError } = users;
  //states
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const persistedPage = history.location.search.slice(1);

  const [params, setParams] = useState({
    page: persistedPage || 1,
    limit: 10,
    search: null,
    status: "all",
  });

  useEffect(() => {
    history.replace({
      pathname: history.location.pathname,
      search: persistedPage,
    });

    const debounce = setTimeout(() => {
      dispatch(getAllUsersApi(params));
    }, 500);
    return () => clearTimeout(debounce);
  }, [dispatch, params, persistedPage]);

  const columns = [
    {
      name: "Id",
      selector: "_id",
    },
    {
      name: "Name",
      selector: "name",
      sortable: true,
    },
    {
      name: "User Name",
      selector: "userName",
      sortable: true,
    },
    {
      name: "Email",
      selector: "email",
      sortable: true,
    },
    {
      name: "Status",
      selector: "status",
      sortable: true,
      center: true,
      cell: (row) => (
        <Box
          className={`d-flex bg-${
            row?.status === "active" ? "success" : "danger"
          } rounded text-white w-75 justify-content-center`}
          sx={{ padding: "5px", fontSize: "12px", fontWeight: "500" }}
        >
          {row.status.toUpperCase()}
        </Box>
      ),
    },
    {
      name: "Team",
      selector: "team",
      center: true,
      cell: (row) => {
        let name = row?.name ? row?.name?.replace(" ", "-") : " ";
        return (
          <Button
            size="sm"
            color="primary"
            style={{ fontSize: 12 }}
            onClick={() => {
              // history.push("/users/user-teams/" + row._id + "?direct#" + name);
                window.open("/users/user-teams/" + row._id + "?direct#" + name, "_blank");
            }}
          >
            View Teams
          </Button>
        );
      },
    },
    {
      name: "Actions",
      selector: "",
      cell: (row) => (
        <div className="d-flex gap-1">
          <Tooltip title="Details" arrow>
            <Icon.Eye
              size={18}
              className="text-primary cursor-pointer mr-1"
              onClick={() => {
                // setIsDetailsModalOpen(row);
                // history.push("/users/user-details/" + row._id);
                window.open("/users/user-details/" + row._id, "_blank");
              }}
            />
          </Tooltip>
          {row?.status === "active" ? (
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

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <Box className="d-flex" gap={2}>
            <TextField
              name="select"
              select
              size="small"
              // fullWidth
              sx={{ height: "40px", width: "250px" }}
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
              {["all", "pending", "active", "banned"].map((option) => (
                <MenuItem key={option} value={option?.toLocaleLowerCase()}>
                  {capitalizeWords(option)}
                </MenuItem>
              ))}
            </TextField>
            <Input
              placeholder="Search"
              onChange={(e) => {
                e.persist();
                setParams((p) => ({ ...p, search: e?.target?.value || null }));
              }}
              value={params.search ?? ""}
            />
          </Box>
        </CardHeader>
        <CardBody>
          {allUsersError ? (
            <p className="text-danger text-bold-600 h4">
              Something went wrong! Please try again later.{" "}
            </p>
          ) : (
            <DataTable
              data={allUsersData?.data ?? []}
              columns={columns}
              noHeader
              pagination
              paginationServer
              progressPending={allUsersLoading}
              paginationComponentOptions={{ noRowsPerPage: true }}
              theme={customizer?.theme}
              paginationComponent={(props) => (
                <TablePaginationActions
                  onChangePage={(page) => {
                    setParams((p) => ({ ...p, page }));
                    history.replace({
                      pathname: history.location.pathname,
                      search: page.toString(),
                    });
                  }}
                  rowCount={props.rowCount}
                  {...allUsersData?.paginate}
                  theme={customizer?.theme}
                />
              )}
            />
          )}
        </CardBody>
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
                isStatusModalOpen?.name ? " of  " + isStatusModalOpen?.name : ""
              } to `}
            <b>
              {isStatusModalOpen?.status === "active" ? "banned" : "active"}
              {"? "}
            </b>
          </p>
         {isStatusModalOpen?.status === "active" ? <Typography variant="caption" className="text-warning">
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
      </Modal>
    </>
  );
};

export default UsersTable;
