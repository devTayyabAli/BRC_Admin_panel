import React, { useEffect, useState } from "react";
import { Media, Row, Col, Button, Container } from "reactstrap";
import * as Icon from "react-feather";
import { history } from "../../../history";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { capitalizeWords } from "../../../extensions/utils/util-functions";
import Rating from "@mui/material/Rating";
import { getTicketsById, updateTicketsById } from "../../../redux/actions/support/supportAction";
import { MenuItem, Select } from "@mui/material";


const statusArray = [
  {
    label: "Select Status",
    value: "default"
  },
  {
    label: "ToDo",
    value: "ToDo"
  },
  {
    label: "Pending",
    value: "Pending"
  },
  {
    label: "Completed",
    value: "Completed"
  },
  {
    label: "Failed",
    value: "Failed"
  }
]


const TicketAccountTab = ({ TicketByIdData, TicketByIdError }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const singleUserData = TicketByIdData?.data;
  const singleUserError = TicketByIdError;
  const persistedPage = history.location.search.slice(1);
  const [FieldValue, setFieldValue] = useState(singleUserData?.status || "")


  useEffect(()=>{
    setFieldValue(singleUserData?.status || "")
  },[singleUserData])


  const handleChange=(value)=>{
    try{
       const payload = {
            status: value,
            email:singleUserData?.userId?.email
        };
        setFieldValue(value)

        const formData = new FormData();
        formData.append("status", payload.status);
        formData.append("email", payload.email);

        dispatch(updateTicketsById({id,values:formData}))

    }catch(e){
      console.log(e)
    }
  }

  return (
    <Row>
      {singleUserError ? (
        <Col className="text-danger">
          Something Went wrong! Please try again later.
        </Col>
      ) : (
        <>
          <Col sm="12">
            <Media className="mb-2">
              <Media className="mr-2 my-25" left>
                <Media
                  className="users-avatar-shadow rounded"
                  object
                  src={singleUserData?.
                    userId?.profilePicture || ""}
                  alt="user profile image"
                  height="84"
                  width="84"
                />
              </Media>
              <Media
                className="mt-2 font-medium-1 text-bold-600 d-flex align-items-center"
                body
              >
                {capitalizeWords(singleUserData?.
                  userId?.name) ?? "-"}

                <Rating
                  name="size-small"
                  // defaultValue={user?.singleUserData?.userRank ?? 0}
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
              <Col xs={12} md={6} className="my-2">
                <b>User Name</b>
                <br />
                {singleUserData?.userId?.userName ?? "-"}
              </Col>
              <Col xs={12} md={6} className="my-2">
                <b>Name</b>
                <br />
                {capitalizeWords(singleUserData?.userId?.name) ?? "-"}
              </Col>
            </Row>
            <Row>
              <Col xs={12} md={6} className="my-2">
                <b>Email</b>
                <br />
                {singleUserData?.userId?.email ?? "-"}
              </Col>
              <Col xs={12} md={6} className="my-2">
                <b>Status</b>
                <br />
                <Select labelId='demo-simple-select-filled-label' id='demo-simple-select-filled'  sx={{ width: "30%" }}
                  onChange={(e) => handleChange(e.target.value)}
                  value={FieldValue}

                >
                  {
                    statusArray.map((item, index) => (
                      <MenuItem value={item?.value}>{item?.label}</MenuItem>
                    ))
                  }

                </Select>

                {/* {capitalizeWords(singleUserData?.status) ?? "-"} */}
              </Col>
            </Row>

            <Row>
              <Col xs={12} md={6} className="my-2">
                <b>Priority</b>
                <br />
                {capitalizeWords(singleUserData?.priority) ?? "-"}
              </Col>
              <Col xs={12} md={6} className="my-2">
                <b>Subject</b>
                <br />
                {singleUserData?.subject ?? "-"}
              </Col>
            </Row>

            <Row>
              <Col xs={12} md={6} className="my-2">
                <b>Description</b>
                <br />
                {singleUserData?.description ?? "-"}
              </Col>
              {/* <Col xs={12} md={6} className="my-2">
                <b>Subject</b>
                <br />
                {singleUserData?.subject ?? "-"}
              </Col> */}
            </Row>



          </Container>
        </>
      )}
      {/* <Row className="d-flex justify-content-end flex-wrap mt-2 w-100">
        <Button.Ripple
          color="warning"
          // onClick={() => history.push("/users/all-users")}
          onClick={() => history.goBack()}
        >
          Back
        </Button.Ripple>
      </Row> */}
    </Row>
  );
};

export default TicketAccountTab;
