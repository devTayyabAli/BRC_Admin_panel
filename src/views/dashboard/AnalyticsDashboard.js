import React, { useEffect, useState } from "react";
import { Row, Col } from "reactstrap";
import TodayStakesTable from "./TodayStakesTable";
import "../../assets/scss/pages/dashboard-analytics.scss";
import * as Icon from "react-feather";
import StatisticsCards from "../../components/@vuexy/statisticsCard/StatisticsCard";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllUDashboardCards,
  getSale,
  getStakeReward,
} from "../../redux/actions/dashboard/dashboardActions";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../helpers/constant";
import toast, { Toaster } from "react-hot-toast";

import DateTimeFilter from "../../components/DateTimeFilter";
import { kgcToUSDT } from "../../contract/staking";
import TodaySaleTable from "./TodaySaleTable";
// import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

const AnalyticsDashboard = () => {
  const dispatch = useDispatch();

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    search: "daily",
    startDate: null,
    endDate: null,
  });
  const [findSaleByUser, setFindByUser] = useState("")
  const [findStakeByUser, setFindStakeByUser] = useState("")

  const {
    dashboardData,
    // , dashboardLoading
  } = useSelector((state) => state.dashboard);
  useEffect(() => {
    dispatch(
      getAllUDashboardCards({
        search: params.search,
        startDate: params.startDate,
        endDate: params.endDate,
      })
    );


  }, [dispatch, params]);

  useEffect(()=>{
    dispatch(
      getStakeReward({
        ...params,
        search: params.search === "date range" ? null : params.search,
        userName:findStakeByUser
      })
    );
  },[dispatch, params,findStakeByUser])

  useEffect(()=>{
    dispatch(
      getSale({
        ...params,
        search: params.search === "date range" ? null : params.search,
        userName:findSaleByUser
      })
    );
  },[dispatch, params,findSaleByUser])

  const [globalTurnover, setTotalTurnover] = useState(0);
  const [userStakes, setUserStakes] = useState(0);
  const [totalRewards, setTotalRewards] = useState(0);
  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!dashboardData) return;
      const newData = await Promise.resolve(
        await kgcToUSDT(Number(dashboardData?.totalGlobal).toFixed(7))
      );
      const userStakes = await Promise.resolve(
        await kgcToUSDT(
          Number(dashboardData?.totalUserStake?.totalAmount).toFixed(7)
        )
      );
      const totalRewards = await Promise.resolve(
        await kgcToUSDT(
          Number(dashboardData?.totalRewardDistribute?.totalAmount).toFixed(7)
        )
      );
      setTotalTurnover(newData);
      setUserStakes(userStakes);
      setTotalRewards(totalRewards);
    };
    updateDataWithUSDT();
  }, [dashboardData]);
  return (
    <React.Fragment>
      <Row className="match-height">
        <Col sm="12" className="d-flex justify-content-end">
          <DateTimeFilter
            setParams={setParams}
            params={params}
            dropdownOptions={["all","daily", "weekly", "monthly", "date range"]}
          />
        </Col>

        <Col lg="3" md="6" sm="12">
          <BasicCard
            stat={dashboardData?.totalusers || "-"}
            Icon={<Icon.User className="primary" size={22} />}
            iconBg="primary"
            cardHeader="Total Users"
          />
        </Col>
        <Col lg="3" md="6" sm="12">
          <BasicCard
            stat={
              globalTurnover
                ? Number(globalTurnover).toFixed(ROUND_OFF_TO)
                : "-"
            }
            Icon={<Icon.RefreshCcw className="success" size={22} />}
            iconBg="success"
            cardHeader={`Global Turnover ${
              params.search === "daily" ? "Today" : params.search ?? ""
            } ${CURRENCY_SYMBOL}`}
          />
        </Col>
        <Col lg="3" md="6" sm="12">
          <BasicCard
            stat={userStakes ? Number(userStakes).toFixed(ROUND_OFF_TO) : "-"}
            Icon={<Icon.TrendingUp className="info" size={22} />}
            iconBg="info"
            cardHeader={`Staking Rewards ${CURRENCY_SYMBOL}`}
          />
        </Col>
        <Col lg="3" md="6" sm="12">
          <BasicCard
            stat={totalRewards?Number(totalRewards).toFixed(ROUND_OFF_TO) : "-"}
            Icon={<Icon.Gift className="warning" size={22} />}
            iconBg="warning"
            cardHeader={`Rewards Distributed ${CURRENCY_SYMBOL}`}
          />
        </Col>
      </Row>
      <Row>
        <Col sm="12">
          <TodayStakesTable setParams={setParams} params={params} findStakeByUser={findStakeByUser} setFindStakeByUser={setFindStakeByUser}  />
        </Col>
      </Row>

      <Row>
        <Col sm="12">
          <TodaySaleTable setParams={setParams} params={params} findSaleByUser={findSaleByUser} setFindByUser={setFindByUser} />
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default AnalyticsDashboard;

const BasicCard = (props) => {
  const { stat, Icon, cardHeader, iconBg } = props;
  return (
    <StatisticsCards
      icon={Icon} // size 22
      stat={stat}
      iconBg={iconBg || ""}
      statTitle={cardHeader}
      hideChart
      // options={subscribersGained}
      // series={subscribersGainedSeries}
      type="area"
    />
  );
};
