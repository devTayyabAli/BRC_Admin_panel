import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  TextField,
  //   Typography,
} from "@mui/material";
import React, { useCallback, useEffect, useState } from "react";
import { setTokenPrice } from "../../../contract/staking";
import { setRate, fetchRate } from "../../../redux/actions/set-rate";
// import * as Icon from "react-feather";
import {
  connectMetamask,
  connectWithMetamask,
  getWeb3,
  getConnectedAddress,
  getChainId,
} from "../../../helpers/web3";
import { toast } from "react-hot-toast"

const SetRate = () => {
  const [amount, setAmount] = useState("");
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    handleRate();
  }, []);
  const handleRate = async () => {
    const res = await fetchRate();
    if (res.data.amount) {
      setAmount(res.data.amount);
    }
  };
  const checkAdminWalletConnected = async (connectedWallet = null) => {
    const web3 = await getWeb3();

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
    try {
      e.preventDefault();
      const NETWORK = {
        97: "Binance Testnet",
        56: "Binance Mainnet",
      };
      const chainId = await getChainId();
      if (chainId !== Number(process.env.REACT_APP_CHAIN_ID)) {
        return toast.error(
          `Please connect with ${
            NETWORK[Number(process.env.REACT_APP_CHAIN_ID)]
          }`
        );
      }
      setLoader(true);
      const connected = await checkAdminWalletConnected();
      if (!connected) {
        return setError(true);
      } else {
        setError(false);
      }
      const tx = await setTokenPrice(amount);
      setLoader(false);
      if (tx?.status && tx?.transactionHash) {
        toast.error(
          `Current Price set successfully`
        )
        await setRate({ amount: Number(amount) });
        handleRate();
      }
    
    } catch (err) {
      console.log(err, "error=>");
      setLoader(false);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Card>
        <CardHeader
          sx={{ textAlign: "center", py: 2, fontSize: 30 }}
          title={"Set Rate"}
        />
        <Divider sx={{ m: "0 !important" }} />
        <form onSubmit={handleSubmit}>
          <CardContent>
            <Grid container>
              <Grid item xs={12}>
                <TextField
                  className="border border-text rounded-sm"
                  size="small"
                  fullWidth
                  label=""
                  type="number"
                  placeholder="BRC Tokens (BRC)"
                  title="BRC Tokens (BRC)"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </Grid>
            </Grid>
            {/* <Box sx={{ display: "flex", mt: 2, alignItems: "center" }}>
              <Box sx={{ mr: 2 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
                  <g fill="none">
                    <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
                    <path
                      fill="#FFF"
                      d="M12.116 14.404L16 10.52l3.886 3.886 2.26-2.26L16 6l-6.144 6.144 2.26 2.26zM6 16l2.26-2.26L10.52 16l-2.26 2.26L6 16zm6.116 1.596L16 21.48l3.886-3.886 2.26 2.259L16 26l-6.144-6.144-.003-.003 2.263-2.257zM21.48 16l2.26-2.26L26 16l-2.26 2.26L21.48 16zm-3.188-.002h.002v.002L16 18.294l-2.291-2.29-.004-.004.004-.003.401-.402.195-.195L16 13.706l2.293 2.293z"
                    />
                  </g>
                </svg>
              </Box>
              <Box>
                <Typography
                  variant="span"
                  sx={{ textDecoration: "uppercase", mt: 2, color: "#9e9eb3" }}
                >
                  BRC Live Rate
                </Typography>
                <Box sx={{ display: "flex", alignItems: "baseline" }}>
                  <Typography
                    variant="h4"
                    sx={{
                      mt: 1,
                      mb: 0,
                      color: "#7367f0",
                      fontWeight: 600,
                      fontSize: 20,
                    }}
                  >
                    0.00
                  </Typography>
                  <Typography
                    variant="span"
                    sx={{ mt: "auto", ml: 2, mb: 0.5 }}
                  >
                    BRC
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ display: "flex", mt: 2, alignItems: "center" }}>
              <Box sx={{ mr: 2 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
                  <g fill="none">
                    <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
                    <path
                      fill="#FFF"
                      d="M12.116 14.404L16 10.52l3.886 3.886 2.26-2.26L16 6l-6.144 6.144 2.26 2.26zM6 16l2.26-2.26L10.52 16l-2.26 2.26L6 16zm6.116 1.596L16 21.48l3.886-3.886 2.26 2.259L16 26l-6.144-6.144-.003-.003 2.263-2.257zM21.48 16l2.26-2.26L26 16l-2.26 2.26L21.48 16zm-3.188-.002h.002v.002L16 18.294l-2.291-2.29-.004-.004.004-.003.401-.402.195-.195L16 13.706l2.293 2.293z"
                    />
                  </g>
                </svg>
              </Box>
              <Box>
                <Typography
                  variant="span"
                  sx={{ textDecoration: "uppercase", mt: 2, color: "#9e9eb3" }}
                >
                  AVAILABLE
                </Typography>
                <Box sx={{ display: "flex", alignItems: "baseline" }}>
                  <Typography
                    variant="h4"
                    sx={{
                      mt: 1,
                      mb: 0,
                      color: "#008000",
                      fontWeight: 600,
                      fontSize: 20,
                    }}
                  >
                    0.00
                  </Typography>
                  <Typography
                    variant="span"
                    sx={{ mt: "auto", ml: 2, mb: 0.5 }}
                  >
                    BRC
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ display: "flex", mt: 2, alignItems: "center" }}>
              <Box sx={{ mr: 2 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
                  <g fill="none">
                    <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
                    <path
                      fill="#FFF"
                      d="M12.116 14.404L16 10.52l3.886 3.886 2.26-2.26L16 6l-6.144 6.144 2.26 2.26zM6 16l2.26-2.26L10.52 16l-2.26 2.26L6 16zm6.116 1.596L16 21.48l3.886-3.886 2.26 2.259L16 26l-6.144-6.144-.003-.003 2.263-2.257zM21.48 16l2.26-2.26L26 16l-2.26 2.26L21.48 16zm-3.188-.002h.002v.002L16 18.294l-2.291-2.29-.004-.004.004-.003.401-.402.195-.195L16 13.706l2.293 2.293z"
                    />
                  </g>
                </svg>
              </Box>
              <Box>
                <Typography
                  variant="span"
                  sx={{ textDecoration: "uppercase", mt: 4, color: "#9e9eb3" }}
                >
                  AVAILABLE
                </Typography>
                <Box sx={{ display: "flex", alignItems: "baseline" }}>
                  <Typography
                    variant="h4"
                    sx={{
                      mt: 1,
                      mb: 0,
                      color: "#008000",
                      fontWeight: 600,
                      fontSize: 20,
                    }}
                  >0.00
                  </Typography>
                  <Typography
                    variant="span"
                    sx={{ mt: "auto", ml: 2, mb: 0.5 }}
                  >
                    USDC($)
                  </Typography>
                </Box>
              </Box>
            </Box> */}
            {/* <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                mt: 2,
              }}
            >
              <Typography
                variant="h5"
                sx={{ textAlign: "center", mt: 1, mb: 1 }}
              >
                <Typography variant="span" sx={{ fontSize: 14 }}>
                  Minimum:
                </Typography>
                <Typography
                  variant="span"
                  sx={{ px: 2, color: "#7367f0", fontWeight: 600 }}
                >
                  $ 0.00
                </Typography>
              </Typography>
              <Typography
                variant="h5"
                sx={{ textAlign: "center", mt: 1, mb: 1 }}
              >
                <Typography variant="span" sx={{ fontSize: 14 }}>
                  Maximum:
                </Typography>
                <Typography
                  variant="span"
                  sx={{ px: 2, color: "#7367f0", fontWeight: 600 }}
                >
                  $0.00
                </Typography>
              </Typography>
              <Typography
                variant="h5"
                sx={{ textAlign: "center", mt: 1, mb: 1 }}
              >
                <Typography variant="span" sx={{ fontSize: 14 }}>
                  Staking Bonus:
                </Typography>
                <Typography
                  variant="span"
                  sx={{ px: 2, color: "#7367f0", fontWeight: 600 }}
                >
                  12.0% Monthly
                </Typography>
              </Typography>
              <Typography
                variant="h5"
                sx={{ textAlign: "center", mt: 1, mb: 1 }}
              >
                <Typography variant="span" sx={{ fontSize: 14 }}>
                  Per day:
                </Typography>
                <Typography
                  variant="span"
                  sx={{ px: 2, color: "#7367f0", fontWeight: 600 }}
                >
                  0.40%
                </Typography>
              </Typography>
            </Box> */}
          </CardContent>
          <Divider sx={{ m: "0 !important" }} />
          <CardActions>
            <Button
              fullWidth
              type="submit"
              sx={{ mr: 2 }}
              disabled={loader || !amount}
              variant="contained"
            >
              {error
                ? `Please connect with admin wallet ${
                    process.env.REACT_APP_ADMIN_WALLET_ADDRESS.slice(0, 4) +
                    "..." +
                    process.env.REACT_APP_ADMIN_WALLET_ADDRESS.slice(-4)
                  }`
                : loader
                ? "Loading...."
                : "Submit"}
              {/* {accError
                ? `Please connect with ${
                    user?.data?.walletAddress?.slice(0, 6) +
                    "..." +
                    user?.data?.walletAddress?.slice(-6)
                  } wallet address `
                : isApprovekgcTxInProgress
                ? "Approve Transaction"
                : isApprovalTokensWaiting
                ? "Approving Tokens"
                : isStakekgcSentTxInProgress
                ? "Approving Transaction"
                : isStakekgcTxInProgress
                ? "Transaction is in Progress, Please wait!"
                : "Activate Now"} */}
            </Button>
          </CardActions>
        </form>
      </Card>
    </Box>
  );
};

export default SetRate;
