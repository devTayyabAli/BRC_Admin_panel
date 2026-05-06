import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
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
    CardHeader,
    CardTitle
} from "reactstrap"
import { getUserTeamRewardDetails } from '../../../../redux/actions/users/usersActions';
import { useParams } from "react-router-dom";
import DateTimeFilter from '../../../../components/DateTimeFilter';
import DataTable from 'react-data-table-component';
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from '../../../../helpers/constant';
import dayjs from 'dayjs';
import { capitalizeUnderScoreWords } from '../../../../extensions/utils/util-functions';
import TablePaginationActions from "../../../../components/Pagination";
import { kgcToUSDT } from '../../../../contract/staking';

export default function UserTeamDetails() {
    const dispatch = useDispatch();
    const { id } = useParams();
    const [data, setData] = useState([]);
      const [totalUserRewardSum, setTotalUserRewardSum] = useState(0)

    const [params, setParams] = useState({
        page: 1,
        limit: 10,
        search: "daily",
        startDate: null,
        endDate: null,
    });
    const { teamRewardLoading, teamRewardData, teamRewardError } = useSelector(
        (state) => state.users.usersReducer
    );
    const customizer = useSelector((state) => state.customizer.customizer);



    useEffect(() => {
        dispatch(getUserTeamRewardDetails({ startDate:params?.startDate,endDate:params?.endDate, userId: id }));
    }, [params])

    useEffect(() => {
        const updateDataWithUSDT = async () => {
          if (!teamRewardData) return;
          const newData = await Promise.all(
            teamRewardData?.teamRewardDetails?.map(async (e) => {
              const val = await kgcToUSDT(Number(e.totalUserRewardSum).toFixed(7));
              return { ...e, amount: val };
            })
          );
          setData(newData);
        };

        updateDataWithUSDT();

        const updateTotalRewardSumWithUSDT = async () => {
          if (!teamRewardData) return;
          const totalReward = await kgcToUSDT(Number(teamRewardData?.totalTeamReward).toFixed(7));
          setTotalUserRewardSum(totalReward)
        }
        updateTotalRewardSumWithUSDT()

      }, [totalUserRewardSum,teamRewardData]);

    const columns = [
        {
          name: "User Name ",
          selector: "UserName",
          cell: (row) => row?.userName ? row?.userName : "-" || "-",
        },

        {
          name: `Amount ${CURRENCY_SYMBOL}`,
          selector: "amount",
          sortable: true,
          cell: (row) => {
            return (
              <div>
                {row?.amount ? Number(row?.amount)?.toFixed(ROUND_OFF_TO) : "-"}
              </div>
            );
          },
        },
        // {
        //   name: "Date",
        //   format: (row) => dayjs(row.createdAt).format("DD-MMM-YYYY"),
        //   selector: "createdAt",
        //   sortable: true,
        // },
      ];

    return (
        <Row>
            <Col sm="12">
                <Card className="match-height">
                    <Col sm="12" className="d-flex justify-content-end mt-2">
                        <DateTimeFilter
                            setParams={setParams}
                            params={params}
                            dropdownOptions={["date range"]}
                        />
                    </Col>

                    <CardHeader sx={{ display: "flex", justifyContent: "space-between" }}>
                        <CardTitle>Reward Detail</CardTitle>
                        <CardTitle>Total Reward : {totalUserRewardSum || 0} </CardTitle>


                    </CardHeader>
                    <CardBody className="pt-2">

                        <CardBody>
                            {teamRewardError ? (
                                <p className="text-danger">
                                    Something went wrong! Please try again.
                                </p>
                            ) : (
                                <DataTable
                                    data={data || []}
                                    // data={detail}
                                    columns={columns}
                                    noHeader
                                    pagination
                                    paginationServer
                                    onChangePage={(page) => {
                                        setParams((p) => ({ ...p, page }));
                                    }}
                                    theme={customizer?.theme}
                                    progressPending={teamRewardLoading}
                                    paginationComponentOptions={{ noRowsPerPage: true }}
                                    paginationComponent={(props) => (
                                        <TablePaginationActions
                                            {...props}
                                            {...teamRewardData?.paginate}
                                            theme={customizer?.theme}
                                        />
                                    )}
                                />
                            )}
                        </CardBody>

                    </CardBody>
                </Card>
            </Col>
        </Row>
    )
}
