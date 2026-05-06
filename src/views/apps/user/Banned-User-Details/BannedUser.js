import React, { useEffect, useState } from 'react'
import { Card, CardBody, CardHeader, CardTitle, Col, Row } from 'reactstrap';
import Tooltip from "@mui/material/Tooltip";
import * as Icon from "react-feather";
import { Box, InputAdornment, MenuItem, TextField, Typography } from "@mui/material";
import { useDispatch, useSelector } from 'react-redux';
import { history } from "../../../../history";
import {
  getBannedUsersApi,
  getAllUsersApi,
  updateUserStatus,
} from "../../../../redux/actions/users/usersActions";
import DataTable from "react-data-table-component";
import moment from 'moment';
import DateTimeFilter from '../../../../components/DateTimeFilter';
import TablePaginationActions from '../../../../components/Pagination';


export default function BannedUsers() {

  const dispatch = useDispatch();
  const users = useSelector((store) => store.users.usersReducer);
  const customizer = useSelector((state) => state.customizer.customizer);

  const { bannedusersDetailsLoading, bannedusersDetailsData, bannedusersDetailsError } = users;
  console.log(bannedusersDetailsData, "bannedusersDetailsData");
  //states
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const persistedPage = history.location.search.slice(1);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    search: "daily",
    startDate: null,
    endDate: null,
  });

  useEffect(() => {
    history.replace({
      pathname: history.location.pathname,
      search: persistedPage,
    });

    const debounce = setTimeout(() => {
      dispatch(getBannedUsersApi(params));
    }, 500);
    return () => clearTimeout(debounce);
  }, [dispatch, params, persistedPage]);

  const columns = [

    {
      name: "Name",
      selector: "name",
      sortable: true,
    },
    {
      name: "User Name",
      selector: "userName",
      sortable: true,
      cell: (row) => (
        <Box
          onClick={() => {
            // setIsDetailsModalOpen(row);
            // history.push("/users/user-details/" + row._id);
            window.open("/users/user-details/" + row._id, "_blank");
          }}
          sx={{
            cursor: "pointer"
          }}
        >
          {row.userName}
        </Box>
      ),
    },
    {
      name: "Email",
      selector: "email",
      sortable: true,
    },
    {
      name: "Referral Name",
      selector: "referrerUserName",
      sortable: true,
    },
    {
      name: `Date `,
      selector: "date",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.BannedAtPk
              ? moment(row.BannedAtPk).format("DD-MMM-YYYY hh:mm:ss A")
              : "-"}
          </div>
        );
      },
    },
    {
      name: "Status",
      selector: "status",
      sortable: true,
      center: true,
      cell: (row) => (
        <Box
          className={`d-flex bg-${row?.status === "active" ? "success" : "danger"
            } rounded text-white w-75 justify-content-center`}
          sx={{ padding: "5px", fontSize: "12px", fontWeight: "500" }}
        >
          {row.status.toUpperCase()}
        </Box>
      ),
    },

  ];
  return (
    <div>
      <React.Fragment>
        <Card>
          <CardHeader>
            <CardTitle>Accounts Details</CardTitle>
            <CardTitle>Total Accounts : {bannedusersDetailsData?.paginate?.totalItems || 0}</CardTitle>

            <Row className="match-height">
              <Col sm="12" className="d-flex justify-content-end">
                <DateTimeFilter
                  setParams={setParams}
                  params={params}
                  dropdownOptions={["all", "daily", "weekly", "monthly", "date range"]}
                />
              </Col>
            </Row>
          </CardHeader>
          <CardBody>
            {bannedusersDetailsError ? (
              <p className="text-danger text-bold-600 h4">
                Something went wrong! Please try again later.{" "}
              </p>
            ) : (
              <DataTable
                data={bannedusersDetailsData?.usersData ?? []}
                columns={columns}
                noHeader
                pagination
                paginationServer
                progressPending={bannedusersDetailsLoading}
                paginationComponentOptions={{ noRowsPerPage: true }}
                theme={customizer?.theme}
                paginationComponent={(props) => (
                  <TablePaginationActions
                    onChangePage={(page) => {
                      console.log(page);
                      setParams((p) => ({ ...p, page }));
                    }}
                    rowCount={props.rowCount}
                    {...bannedusersDetailsData?.paginate}
                    theme={customizer?.theme}
                  />
                )}
              />
            )}
          </CardBody>
        </Card>

      </React.Fragment>

    </div>
  )
}
