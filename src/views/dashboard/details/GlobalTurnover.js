import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  // Button,
  // Modal,
  // ModalHeader,
  // ModalBody,
  // ModalFooter,
} from "reactstrap";
import DataTable from "react-data-table-component";
import * as Icon from "react-feather";
import Tooltip from "@mui/material/Tooltip";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllUsersApi,
  // updateUserStatus,
} from "../../../redux/actions/users/usersActions";
import { history } from "../../../history";

const GlobalTurnover = () => {
  const dispatch = useDispatch();
  const users = useSelector((store) => store.users.usersReducer);
  const customizer = useSelector((state) => state.customizer.customizer);

  const { allUsersLoading, allUsersData } = users;
  //states
  // const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  // const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [params, setParams] = useState({ page: 1, limit: 10 });

  useEffect(() => {
    dispatch(getAllUsersApi(params));
  }, [dispatch, params]);

  const columns = [
    {
      name: "Id",
      selector: "id",
      cell: (row, index) => <div>{index + 1} </div>,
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
        <div
          className={`d-flex bg-${
            row?.status === "active" ? "success" : "danger"
          } rounded text-white w-75 justify-content-center`}
          style={{ padding: "5px" }}
        >
          {row.status.toUpperCase()}
        </div>
      ),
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
                history.push("/users/user-details/" + row._id);
              }}
            />
          </Tooltip>
          {row?.status === "active" ? (
            <Tooltip title="Mark as Banned" arrow>
              <Icon.ToggleRight
                size={18}
                className="text-success cursor-pointer mr-1"
                // onClick={() => setIsStatusModalOpen(row)}
              />
            </Tooltip>
          ) : (
            <Tooltip title="Mark as Active" arrow>
              <Icon.ToggleLeft
                size={18}
                className="text-danger cursor-pointer mr-1"
                // onClick={() => setIsStatusModalOpen(row)}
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
          <CardTitle>Global Turnover</CardTitle>
        </CardHeader>
        <CardBody>
          <DataTable
            data={allUsersData?.data ?? []}
            columns={columns}
            noHeader
            pagination
            paginationServer
            paginationTotalRows={allUsersData?.paginate?.totalItems}
            onChangePage={(page) => {
              setParams((p) => ({ ...p, page }));
            }}
            progressPending={allUsersLoading}
            paginationComponentOptions={{ noRowsPerPage: true }}
            theme={customizer?.theme}
          />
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

export default GlobalTurnover;
