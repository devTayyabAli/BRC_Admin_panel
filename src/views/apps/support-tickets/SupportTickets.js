import React, { useEffect, useState } from "react";
import { Row, Col } from "reactstrap";
// import TodayStakesTable from "./../TodayStakesTable";
import "../../../assets/scss/pages/dashboard-analytics.scss";
import * as Icon from "react-feather";
import StatisticsCards from "../../../components/@vuexy/statisticsCard/StatisticsCard";

import toast, { Toaster } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { getAllTicketsDashboardCards } from "../../../redux/actions/support/supportAction";
import TicketTable from './index'


export default function SupportTickets() {
    const dispatch = useDispatch();
    const [params, setParams] = useState({
        page: 1,
        limit: 10,
        search: "daily",
        startDate: null,
        endDate: null,
    });
    const {

        supportDashboardData
        // , dashboardLoading
    } = useSelector((state) => state.support);
    useEffect(() => {
        dispatch(
            getAllTicketsDashboardCards()
        );
        // dispatch(
        //     getStakeReward({
        //         ...params,
        //         search: params.search === "date range" ? null : params.search,
        //     })
        // );
    }, [dispatch, params]);
    return (
        <div>
            <React.Fragment>
                <Row className="match-height">
                    {/* <Col sm="12" className="d-flex justify-content-end">
          <DateTimeFilter
            setParams={setParams}
            params={params}
            dropdownOptions={["daily", "weekly", "monthly", "date range"]}
          />
        </Col> */}

                    <Col lg="3" md="6" sm="12">
                        <BasicCard
                            stat={supportDashboardData?.data?.totalInProgressTickets ?? 0}
                            Icon={<Icon.Briefcase className="primary" size={22} />}
                            iconBg="primary"
                            cardHeader="Total Active Tickets"
                        />
                    </Col>
                    <Col lg="3" md="6" sm="12">
                        <BasicCard
                            stat={supportDashboardData?.data?.totalTODOTickets ?? 0}
                            Icon={<Icon.FilePlus className="success" size={22} />}
                            iconBg="success"
                            cardHeader={`Total ToDo Tickets`}
                        />
                    </Col>
                    <Col lg="3" md="6" sm="12">
                        <BasicCard
                            stat={supportDashboardData?.data?.totalCompletedTickets ?? 0}
                            Icon={<Icon.Clipboard className="info" size={22} />}
                            iconBg="info"
                            cardHeader={`Total Completed Tickets`}
                        />
                    </Col>
                    <Col lg="3" md="6" sm="12">
                        <BasicCard
                            stat={supportDashboardData?.data?.allTickets ?? 0}
                            Icon={<Icon.Database className="warning" size={22} />}
                            iconBg="warning"
                            cardHeader={`All Tickets`}
                        />
                    </Col>
                </Row>
                <Row>
                    <Col sm="12">
                        <TicketTable setParams={setParams} />
                    </Col>
                </Row>
            </React.Fragment>

        </div>
    )
}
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