import React, { Suspense, lazy, useEffect } from "react";
import { Router, Switch, Route } from "react-router-dom";
import { history } from "./history";
import { connect, useDispatch, useSelector } from "react-redux";
import Spinner from "./components/@vuexy/spinner/Loading-spinner";
import { ContextLayout } from "./utility/context/Layout";
import AuthGuard from "./utility/AuthGuard";
import { changeMode } from "./redux/actions/customizer";
import { ThemeProvider, createTheme } from "@mui/material/styles";
const userstakinghistory = lazy(() =>
  import("./views/apps/user/userStakeHistory/UserStakingHistory"))
const supportTickets = lazy(() =>
  import("./views/apps/support-tickets/SupportTickets"))
const ticketsView = lazy(() =>
  import("./views/apps/support-tickets/TicketsView"))

const userDetails = lazy(() =>
  import("./views/apps/user/details-view/DetailsView"))

const teamsView = lazy(() =>
  import("./views/apps/user/teams-view/TeamsView")
);
const error404 = lazy(() => import("./views/pages/misc/error/404"));
const Login = lazy(() => import("./views/pages/authentication/login/Login"));
const changePassword = lazy(() => import("./views/pages/authentication/ChangePassword"));
// const forgotPassword = lazy(() =>
//   import("./views/pages/authentication/ForgotPassword")
// );

const allUsers = lazy(() => import("./views/apps/user/allUsers"));
const giftRewards = lazy(() => import("./views/apps/gift-rewards/GiftRewards"));

const analyticsDashboard = lazy(() =>
  import("./views/dashboard/AnalyticsDashboard")
);
const userdailydetails = lazy(() =>
  import("./views/apps/user-details/UserDetails")
);

const newsupdates = lazy(() =>
  import("./views/NewsUpdates/NewsUpdates")
)
const bannedUserHistory = lazy(() =>
  import("./views/apps/user/Banned-User-Details/BannedUser")
)

const userteamdetails = lazy(() =>
  import("./views/apps/user/details-view/UserTeamDetails")
);
const cashInflow = lazy(() => import("./views/dashboard/details/CashInflow"));
const globalTurnover = lazy(() =>
  import("./views/dashboard/details/GlobalTurnover")
);
const cashOutflow = lazy(() =>
  import("./views/dashboard/details/CashOutflow")
);
const setRate = lazy(() => import("./views/pages/set-rate/SetRate"));
const stakeUsers = lazy(() => import("./views/pages/stake-users/StakeUsers"));

const RouteConfig = ({ component: Component, fullLayout, ...rest }) => (
  <Route
    {...rest}
    render={(props) => {
      return (
        <ContextLayout.Consumer>
          {(context) => {
            let LayoutTag =
              fullLayout === true ? context.fullLayout : context.VerticalLayout;
            return (
              <LayoutTag {...props} permission={props.user}>
                <Suspense fallback={<Spinner />}>
                  <Component {...props} />
                </Suspense>
              </LayoutTag>
            );
          }}
        </ContextLayout.Consumer>
      );
    }}
  />
);
const mapStateToProps = (state) => {
  return {
    user: state.auth.login.userRole,
  };
};

const AppRoute = connect(mapStateToProps)(RouteConfig);

// class AppRouter extends React.Component {
const AppRouter = () => {
  const dispatch = useDispatch();
  const theme = localStorage.getItem("theme");
  useEffect(() => {
    dispatch(changeMode(theme));
  }, [dispatch, theme]);
  const { theme: mode } = useSelector((state) => state.customizer.customizer);

  const darkTheme = createTheme({
    palette: {
      mode: mode === "dark" ? "dark" : "light",
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "4px !important",
          },
        },
      },
    },
  });
  return (
    <ThemeProvider theme={darkTheme}>
      <Router history={history}>
        <Switch>
          <AppRoute exact path="/" component={Login} fullLayout />
          <AppRoute path="/login" component={Login} fullLayout />

          <AuthGuard>
            <AppRoute path="/change-password" component={changePassword} />
            <AppRoute path="/dashboard" component={analyticsDashboard} />
            <AppRoute path="/users/all-users" component={allUsers} />
            <AppRoute path="/users/user-details/:id" component={userDetails} />
            <AppRoute path="/users/user-team-details/:id" component={userteamdetails} />
            <AppRoute path="/users/user-stakinghistory/:id" component={userstakinghistory} />
            <AppRoute path="/users/user-teams/:id" component={teamsView} />
            <AppRoute path="/gift-rewards" component={giftRewards} />
            <AppRoute path="/users-details" component={userdailydetails} />
            <AppRoute path="/banner" component={newsupdates} />
            <AppRoute path="/banned-user" component={bannedUserHistory} />




            <AppRoute path="/global-turnover" component={globalTurnover} />
            <AppRoute path="/cash-inflow" component={cashInflow} />
            <AppRoute path="/cash-outflow" component={cashOutflow} />
            <AppRoute path="/set-rate" component={setRate} />
            <AppRoute path="/stake-users" component={stakeUsers} />
            <AppRoute path="/support-history" component={supportTickets} />
            <AppRoute path="/support/ticket-details/:id" component={ticketsView} />


          </AuthGuard>
          <AppRoute component={error404} fullLayout />
        </Switch>
      </Router>
    </ThemeProvider>
  );
};

export default AppRouter;
