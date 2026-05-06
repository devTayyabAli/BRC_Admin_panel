import React from "react"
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
import { User, BarChart2, Gift, } from "react-feather"
import AccountTab from "./Account"
import Bonuses from "./Bonuses";
import Staking from "./Staking"
import "../../../../assets/scss/pages/users.scss"
import WithdrawDetails from "./Withdraw"
import { PiHandWithdrawBold, PiRankingFill } from "react-icons/pi";
import { GiBuyCard } from "react-icons/gi";
import { TbTransferVertical } from "react-icons/tb";
import SellKGCDetails from "./SellKGC"
import FundsTransferRecodesDetails from "./FundsTransferRecodes"
import FundReceivedHistory from "./FundReceivedHistory"
import BuyKGCToken from "./BuyKGCToken"
import RankStatus from "./RankStatus"
const UserDetails = () => {

  const [activeTab, setActiveTab] = React.useState("1")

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
                  <span className="align-middle ml-50">Staking</span>
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={classnames({
                    active: activeTab === "3"
                  })}
                  onClick={() => {
                    setActiveTab("3")
                  }}
                >
                  <Gift size={16} />
                  <span className="align-middle ml-50">Bonuses</span>
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink
                  className={classnames({
                    active: activeTab === "4"
                  })}
                  onClick={() => {
                    setActiveTab("4")
                  }}
                >
                  <PiHandWithdrawBold size={16} />
                  <span className="align-middle ml-50">Withdraw</span>
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={classnames({
                    active: activeTab === "5"
                  })}
                  onClick={() => {
                    setActiveTab("5")
                  }}
                >
                  <GiBuyCard size={16} />
                  <span className="align-middle ml-50">BRC Sell</span>
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={classnames({
                    active: activeTab === "6"
                  })}
                  onClick={() => {
                    setActiveTab("6")
                  }}
                >
                  <GiBuyCard size={16} />
                  <span className="align-middle ml-50">BRC Buy</span>
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={classnames({
                    active: activeTab === "7"
                  })}
                  onClick={() => {
                    setActiveTab("7")
                  }}
                >
                  <TbTransferVertical size={16} />
                  <span className="align-middle ml-50">Funds Transfer Records</span>
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={classnames({
                    active: activeTab === "8"
                  })}
                  onClick={() => {
                    setActiveTab("8")
                  }}
                >
                  <TbTransferVertical size={16} />
                  <span className="align-middle ml-50">Fund Received Records</span>
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={classnames({
                    active: activeTab === "9"
                  })}
                  onClick={() => {
                    setActiveTab("9")
                  }}
                >
                  <PiRankingFill size={16} />
                  <span className="align-middle ml-50">Rank Status</span>
                </NavLink>
              </NavItem>
            </Nav>
            <TabContent activeTab={activeTab}>
              <TabPane tabId="1">
                <AccountTab />
              </TabPane>
              <TabPane tabId="2">
                <Staking />
              </TabPane>
              <TabPane tabId="3">
                <Bonuses />
              </TabPane>
              <TabPane tabId="4">
                <WithdrawDetails />
              </TabPane>
              <TabPane tabId="5">
                <SellKGCDetails  activeTab={activeTab} />
              </TabPane>
              <TabPane tabId="6">
                <BuyKGCToken activeTab={activeTab} />
              </TabPane>
              <TabPane tabId="7">
                <FundsTransferRecodesDetails activeTab={activeTab} />
              </TabPane>
              <TabPane tabId="8">
                <FundReceivedHistory activeTab={activeTab} />
              </TabPane>
               <TabPane tabId="9">
                <RankStatus activeTab={activeTab} />
              </TabPane>

            </TabContent>
          </CardBody>
        </Card>
      </Col>
    </Row>
  )

}
export default UserDetails
