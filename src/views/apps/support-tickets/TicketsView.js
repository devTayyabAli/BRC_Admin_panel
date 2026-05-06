import React, { useEffect } from "react"
import {
  Card,
  CardBody,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane
} from "reactstrap"
import classnames from "classnames"
import { User, BarChart2, Gift,  } from "react-feather"
import AccountTab from "../user/details-view/Account"
import Staking from "../user/details-view/Staking"
import "../../../assets/scss/pages/users.scss"
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom";
import { getTicketsById } from "../../../redux/actions/support/supportAction"
import TicketAccountTab from "./TicketAccount"
import TicketMediaDetails from "./TicketMedia"
const  TicketsView=()=> {

  const [activeTab, setActiveTab] = React.useState("1")
  const dispatch = useDispatch();
  const { id } = useParams();
  const { TicketByIdData, TicketByIdError,updateTicketByIdData } = useSelector((state) => state.support);

  useEffect(() => {
    dispatch(getTicketsById({ id }));
  }, [dispatch,updateTicketByIdData, id]);

    return (
      <Row>
        <Col sm="12">
          <Card>
            <CardBody className="pt-2">
              <Nav tabs>
                <NavItem>
                  <NavLink
                    className={classnames({
                      active: activeTab === "1"
                    })}
                    onClick={() => {
                      setActiveTab("1")
                    }}
                  >
                    <User size={16} />
                    <span className="align-middle ml-50">Account</span>
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink
                    className={classnames({
                      active: activeTab === "2"
                    })}
                    onClick={() => {
                      setActiveTab("2")
                    }}
                  >
                    <BarChart2 size={16} />
                    <span className="align-middle ml-50">Medis</span>
                  </NavLink>
                </NavItem>

              </Nav>
              <TabContent activeTab={activeTab}>
                <TabPane tabId="1">
                  <TicketAccountTab TicketByIdError={TicketByIdError} TicketByIdData={TicketByIdData} />
                </TabPane>
                <TabPane tabId="2">
                  <TicketMediaDetails TicketByIdError={TicketByIdError} TicketByIdData={TicketByIdData} />
                </TabPane>

              </TabContent>
            </CardBody>
          </Card>
        </Col>
      </Row>
    )

}
export default TicketsView
