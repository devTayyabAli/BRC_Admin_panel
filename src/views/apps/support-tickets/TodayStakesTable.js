import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "reactstrap";
import DataTable from "react-data-table-component";
import TablePaginationActions from "../../components/Pagination";
import { CURRENCY_SYMBOL, ROUND_OFF_TO } from "../../helpers/constant";

import { useSelector } from "react-redux";
import { kgcToUSDT } from "../../contract/staking";

const TodayStakesTable = (props) => {
  const { setParams } = props;
  const [data, setData] = useState([]);
  const { stakeRewardsData, stakeRewardsLoading, stakeRewardsError } =
    useSelector((state) => state.dashboard);
  const customizer = useSelector((state) => state.customizer.customizer);

  useEffect(() => {
    const updateDataWithUSDT = async () => {
      if (!stakeRewardsData) return;
      const newData = await Promise.all(
        stakeRewardsData?.userStakeReward?.map(async (e) => {
          const stakeValue = await kgcToUSDT(Number(e.stakeAmount).toFixed(7));
          const rewardValue = await kgcToUSDT(
            Number(e.totalRewardAmount).toFixed(7)
          );
          return {
            ...e,
            stakeAmount: stakeValue,
            totalRewardAmount: rewardValue,
          };
        })
      );
      setData(newData);
    };

    updateDataWithUSDT();
  }, [stakeRewardsData]);
  const columns = [
    {
      name: `Stake Amount ${CURRENCY_SYMBOL}`,
      selector: "stakeAmount",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.stakeAmount
              ? Number(row?.stakeAmount)?.toFixed(ROUND_OFF_TO)
              : "-"}
          </div>
        );
      },
    },

    {
      name: `Reward Amount ${CURRENCY_SYMBOL}`,
      selector: "totalRewardAmount",
      sortable: true,
      cell: (row) => {
        return (
          <div>
            {row?.totalRewardAmount
              ? Number(row?.totalRewardAmount)?.toFixed(ROUND_OFF_TO)
              : "-"}
          </div>
        );
      },
    },
  ];

  return (
    <Card className="position-relative">
      <CardHeader style={{ minHeight: "45px" }}>
        <CardTitle>Today's Tickets</CardTitle>
      </CardHeader>

      {stakeRewardsError ? (
        <p className="text-danger text-bold-600 h4 pl-3">
          Something went wrong! Please try again later.{" "}
        </p>
      ) : (
        <DataTable
          data={data ?? []}
          columns={columns}
          noHeader
          pagination={Boolean(stakeRewardsData?.paginate)}
          theme={customizer?.theme}
          onChangePage={(page) => {
            setParams((p) => ({ ...p, page }));
          }}
          paginationComponent={(props) => (
            <TablePaginationActions
              onChangePage={(page) => {
                console.log(page);
                setParams((p) => ({ ...p, page }));
              }}
              rowCount={props.rowCount}
              {...stakeRewardsData?.paginate}
              theme={customizer?.theme}
            />
          )}
          progressPending={stakeRewardsLoading}
        />
      )}
    </Card>
  );
};

export default TodayStakesTable;

