import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Input,
} from "reactstrap";
import classnames from "classnames";
import { Circle, Disc } from "react-feather";
import DirectReferrals from "./DirectReferrals";
import ActiveReferrals from "./ActiveReferrals";
import InactiveReferrals from "./InactiveReferrals";
import ActiveDownline from "./ActiveDownline";
import InactiveDownline from "./InactiveDownline";
import "../../../../assets/scss/pages/users.scss";
import { history } from "../../../../history";
import { useDispatch } from "react-redux";
import { getUserTeamDetails } from "../../../../redux/actions/users/usersActions";
import { useParams, useLocation } from "react-router-dom";
import { capitalizeWords } from "../../../../extensions/utils/util-functions";
import { Box, TextField, Typography } from "@mui/material";
import DateTimeFilter from "../../../../components/DateTimeFilter";

const TeamsView = () => {
  const [activeTab, setActiveTab] = React.useState("1");
  const [params, setParams] = useState({
    limit: 10,
    page: 1,
    type: "direct",
    startDate: null,
    endDate: null,
    userName: ""
  });
  const dispatch = useDispatch();
  const { id } = useParams();
  const searchParams = useLocation();

  const tabsData = [
    {
      tabNo: "1",
      tabName: "Direct Referral",
      Content: <DirectReferrals params={params} setParams={setParams} />,
      params: "direct",
    },
    {
      tabNo: "2",
      tabName: "Active Referral",
      Content: <ActiveReferrals params={params} setParams={setParams} />,
      params: "directActive",
    },
    {
      tabNo: "3",
      tabName: "Inactive Referral",
      Content: <InactiveReferrals params={params} setParams={setParams} />,
      params: "directPending",
    },
    {
      tabNo: "4",
      tabName: "Active Downline",
      Content: <ActiveDownline params={params} setParams={setParams} />,
      params: "downlineActive",
    },
    {
      tabNo: "5",
      tabName: "InActive Downline",
      Content: <InactiveDownline params={params} setParams={setParams} />,
      params: "downlinePending",
    },
  ];


  useEffect(() => {
    const debounce = setTimeout(() => {
    dispatch(getUserTeamDetails({ params, userId: id }));
    }, 500);
    return () => clearTimeout(debounce);
  }, [dispatch, id, params]);
  const userNameForTeam = capitalizeWords(
    String(searchParams?.hash)?.replace("#", "")
  );
  return (
    <Row>
      <Col sm="12">
        <Card>
          <CardBody className="pt-2">
            <Box
              sx={{ display: "flex", justifyContent: 'space-between', alignItems: "center" }}
            >
              <Box>
                <Typography>
                  {searchParams?.hash && (
                    <div>
                      Team of <b>{userNameForTeam?.replace("-", " ")}</b>
                    </div>
                  )}
                </Typography>
              </Box>
              <Box sx={{display:"flex",gap:"10px"}}>
                <DateTimeFilter
                  setParams={setParams}
                  params={params}
                  dropdownOptions={["date range"]}
                />
                <Input
                  placeholder="Search username"
                  onChange={(e) => {
                    e.persist();
                    setParams((p) => ({ ...p, userName: e?.target?.value || null }));
                  }}
                  value={params?.userName ?? ""}
                />
                
              </Box>
            </Box>

            <Nav tabs>
              {tabsData.map((item) => (
                <TabItem
                  key={item.tabNo}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  setParams={setParams}
                  hash={userNameForTeam}
                  {...item}
                  TabIcon={activeTab === item.tabNo ? Disc : Circle}
                />
              ))}
            </Nav>
            <TabContent activeTab={activeTab}>
              {tabsData.map(({ Content, ...item }) => (
                <TabPane tabId={item.tabNo} key={item.tabNo}>
                  {Content}
                </TabPane>
              ))}
            </TabContent>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};
export default TeamsView;

const TabItem = (props) => {
  const {
    tabNo,
    activeTab,
    setActiveTab,
    tabName,
    TabIcon,
    params,
    setParams,
    hash,
  } = props;
  const { pathname } = history;
  return (
    <NavItem>
      <NavLink
        className={classnames({
          active: activeTab === tabNo,
        })}
        onClick={() => {
          setActiveTab(tabNo);
          setParams({ limit: 10, page: 1, type: params });
          history.replace({
            pathname: pathname,
            search: params,
            hash: hash,
          });
        }}
      >
        <TabIcon size={16} />
        <span className="align-middle ml-50">{tabName}</span>
      </NavLink>
    </NavItem>
  );
};
