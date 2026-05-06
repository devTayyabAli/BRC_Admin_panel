import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  TextField,
  Typography,
  //   Typography,
} from "@mui/material";
import React, { useCallback, useEffect, useState } from "react";
import { getAllUsersApi } from "../../../redux/actions/users/usersActions";
import { useDispatch, useSelector } from "react-redux";
import { fetchKGCTokens, stakeTokens } from "../../../contract/staking";
import {
  completeStake,
  stakeKGC,
  stakeKGCOnTransaction,
} from "../../../redux/actions/staking-page/stakingPageActions";
import {
  // connectMetamask,
  connectWithMetamask,
  // getWeb3,
  getConnectedAddress,
} from "../../../helpers/web3";
import { toast } from "react-hot-toast";

const StakeUsers = () => {
  const dispatch = useDispatch();
  const users = useSelector((store) => store.users.usersReducer);
  const { allUsersLoading, allUsersData, allUsersError } = users;
  const [amount, setAmount] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [kgc, setKgc] = useState(0);
  const [error, setError] = useState(false);
  const [inputError, setInputError] = useState("");
  const [loader, setLoader] = useState(false);

  const [params, setParams] = useState({
    page: 1,
    limit: 40,
    search: null,
    status: "all",
  });
  useEffect(() => {
    setKGCTokens();
  }, [amount]);
  const setKGCTokens = async () => {
    const kgc = await fetchKGCTokens(amount);
    setKgc(kgc);
  };

  const fetchUsers = useCallback(() => {
    dispatch(
      getAllUsersApi({
        ...params,
        search: params.search === "" ? null : params.search,
      })
    );
  }, [dispatch, params]);

  useEffect(() => {
    const debounce = setTimeout(fetchUsers, 300);
    return () => clearTimeout(debounce);
  }, [fetchUsers]); // Fetch users whenever the search term changes
  const onTransactionHash = async (txHash, stakeData) => {
    //api call call2
    // setTransactionHash(txHash);
    await stakeKGCOnTransaction({
      id: stakeData?.data?._id,
      data: {
        userId: selectedUser?._id,
        txHash,
        fiatAmount: Number(amount), // Input 1 - Fiat
        cryptoAmount: Number(kgc), // Input 2 - Crypto
      },
    });
  };

  const onComplete = async (receipt) => {
    await completeStake(receipt?.transactionHash);
    setLoader(false);
    toast.success("Stake completed successfully");
  };

  const checkAdminWalletConnected = async (connectedWallet = null) => {
    connectedWallet = await getConnectedAddress();
    if (
      !connectedWallet ||
      connectedWallet !== process.env.REACT_APP_ADMIN_WALLET_ADDRESS
    ) {
      connectedWallet = await connectWithMetamask();
    }

    if (connectedWallet !== process.env.REACT_APP_ADMIN_WALLET_ADDRESS) {
      return false;
      // return checkAdminWalletConnected(newlyConnected);
    }
    return connectedWallet[0];
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (parseFloat(amount) < 50) {
        setInputError("Amount must be greater than 50$");
        return;
      }
      //api call 1 first

      const connected = await checkAdminWalletConnected();
      if (!connected) {
        return setError(true);
      } else {
        setError(false);
      }

      setLoader(true);
      const stakeData = await stakeKGC({
        userId: selectedUser?._id,
        amount: Number(kgc),
      });

      await stakeTokens(
        selectedUser?.walletAddress, // Dynamic User Wallet Address
        kgc, // Amount
        stakeData,
        onTransactionHash, // TransactionHashHandler
        onComplete
      ); //replace  address from user input
      setAmount(0);
      setSelectedUser(null);
    } catch (err) {
      console.error("handleSubmit ~ err:", err);
      setLoader(false);
      toast.error(err?.message);
    }
  };
  const customUserData = allUsersData?.data?.map((i) => ({
    ...i,
    nameUserName: `${i.name} (${i.userName})`,
  }));

  const handleAmountChange = (e) => {
    const input = e.target.value;
    const decimalCount = (input.match(/\./g) || []).length; // Count decimals
    if (decimalCount > 1) {
      setInputError("Cannot enter multiple decimals");
      return;
    }

    // Validate against the range of 50 to 500,000
    if (input !== "" && parseFloat(input) > 500000) {
      setInputError("Amount must be between $50 and $500,000");
      return;
    }

    // Validate input for numbers and a single decimal point
    const isValidInput = /^(\d*\.?\d*)$/.test(input);
    if (!isValidInput) {
      setInputError("Only numbers and a single decimal point are allowed");
      return;
    }

    // Update state with validated input
    setAmount(input);
    setInputError(""); // Clear any previous error
  };
  return (
    <Box sx={{ p: 2 }}>
      <Card>
        <CardHeader
          sx={{ textAlign: "center", py: 2, fontSize: 30 }}
          title="Stake Users"
        />
        <Divider sx={{ m: "0 !important" }} />
        <form onSubmit={handleSubmit}>
          <CardContent>
            <Grid container>
              <Grid item xs={12} sx={{ my: 2, position: "relative" }}>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Enter Stake Amount ($)"
                  value={amount}
                  error={Boolean(inputError)}
                  onChange={handleAmountChange}
                  sx={{
                    "&.MuiTextField-root input": {
                      border: `1px solid ${
                        Boolean(inputError) ? "#f44336" : "#484C50"
                      }`,
                      borderRadius: 1,
                    },
                  }}
                  helperText={inputError}
                  // onChange={(e) => setAmount(e.target.value)}
                  label={
                    <Box
                      sx={(theme) => {
                        return {
                          background: theme.palette.background.paper,
                          backgroundImage: `linear-gradient(#ffffff0d, #ffffff0d)`,
                        };
                      }}
                    >
                      Amount ($)
                    </Box>
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  className="border border-text rounded-sm"
                  size="small"
                  fullWidth
                  label=""
                  disabled
                  type="text"
                  placeholder="BRC Tokens (BRC)"
                  title="BRC Tokens (BRC)"
                  value={`${kgc ?? 0} BRC`}
                />
              </Grid>

              <Grid item xs={12} mt={2}>
                <Autocomplete
                  options={
                    customUserData ?? [{ _id: 0, nameUserName: "Loading ..." }]
                  }
                  loading={allUsersLoading}
                  isOptionEqualToValue={(option, value) =>
                    option._id === value._id
                  }
                  getOptionLabel={(user) => user.nameUserName}
                  onChange={(event, value) => {
                    setSelectedUser(value);
                    // user value
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      size="small"
                      sx={{
                        border: `1px solid #484C50`,
                        borderRadius: 1,
                      }}
                      label={
                        <Box
                          sx={(theme) => {
                            return {
                              background: theme.palette.background.paper,
                              backgroundImage: `linear-gradient(#ffffff0d, #ffffff0d)`,
                            };
                          }}
                        >
                          Search Users
                        </Box>
                      }
                      onBlur={(e) => {
                        // e.persist();
                        setParams((p) => ({
                          ...p,
                          search: null,
                        }));
                      }}
                      onChange={(e) => {
                        e.persist();
                        setParams((p) => ({
                          ...p,
                          search: e.target.value,
                        }));
                      }}
                    />
                  )}
                />
              </Grid>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  mt: 8,
                }}
              >
                <Box>
                  <Typography variant="h5" sx={{ mt: 1, mb: 1 }}>
                    <Typography variant="span" sx={{ fontSize: 14 }}>
                      Minimum:
                    </Typography>
                    <Typography
                      variant="span"
                      sx={{ px: 2, color: "#7367f0", fontWeight: 600 }}
                    >
                      50 {"$"}
                    </Typography>
                  </Typography>
                  <Typography variant="h5" sx={{ mt: 1, mb: 1 }}>
                    <Typography variant="span" sx={{ fontSize: 14 }}>
                      Maximum:
                    </Typography>
                    <Typography
                      variant="span"
                      sx={{ px: 2, color: "#7367f0", fontWeight: 600 }}
                    >
                      500000 {"$"}
                    </Typography>
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </CardContent>
          <Divider sx={{ m: "0 !important" }} />
          <CardActions>
            <Button
              fullWidth
              type="submit"
              sx={{ mr: 2 }}
              disabled={loader || !Number(kgc) || error || !selectedUser}
              variant="contained"
            >
              {error
                ? `Please connect with admin wallet ${
                    process.env.REACT_APP_ADMIN_WALLET_ADDRESS?.slice(0, 4) +
                    "..." +
                    process.env.REACT_APP_ADMIN_WALLET_ADDRESS?.slice(-4)
                  }`
                : loader
                ? "Loading...."
                : "Submit"}
            </Button>
          </CardActions>
        </form>
      </Card>
    </Box>
  );
};

export default StakeUsers;
