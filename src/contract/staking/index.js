import { CONTRACT_DETAILS, CONTRACT_DETAILS_KGC } from "../index";
import {
  getWeb3,
  getContractMethods,
  connectMetamask,
  connectWithMetamask,
} from "../../helpers/web3";
import { toast } from "react-toastify";

import Web3 from "web3";

export const getWeb3Instance = async () => {
  try {
    let instance;

    instance = new Web3("https://bnb-mainnet.g.alchemy.com/v2/t2m-k706O1_CKUrV_fIYVVYYdew4oZrx");

    return instance;
  } catch (error) {
    toast.error("Failed to connect to Web3");
    console.error("Web3 connection error:", error);
    return null;
  }
};
export const setTokenPrice = async (price) => {
  try {
    const methods = await getContractMethods(
      CONTRACT_DETAILS.staking.abi,
      CONTRACT_DETAILS.staking.address
    );

    const web3 = await getWeb3();
    //   await  connectWithMetamask()
    const address = await connectMetamask();
    const tokenTx = await methods
      .setCurrentPrice(web3.utils.toWei(`${price}`))
      .send({ from: address });
    return tokenTx;
  } catch (err) {
    console.log(err, "error=>");
    throw Error(err)
  }
};

export const stakeTokens = async (
  address,
  amount,
  stakeData,
  onTransactionHash,
  onComplete
) => {
  try {
    const methods = await getContractMethods(
      CONTRACT_DETAILS.staking.abi,
      CONTRACT_DETAILS.staking.address
    );

    const web3 = await getWeb3();
    //   await  connectWithMetamask()
    const connectedAddress = await connectMetamask();
    await methods
      .stakeTokenByOwner(address, web3.utils.toWei(`${amount}`))
      .send({ from: connectedAddress })
      .on("transactionHash", (hash) => {
        onTransactionHash(hash, stakeData);
      })
      .on("receipt", (receipt) => {
        toast.success("Transaction Completed");
        onComplete(receipt);
      })
      .on("error", (error) => {
        toast.error(error?.message);
      });
  } catch (err) {
    console.log(err, "error=>");
    throw Error(err)

  }
};

export const fetchKGCTokens = async (usdtPrice = 100) => {
  try {
    // const methods = await getContractMethods(
    //   CONTRACT_DETAILS.staking.abi,
    //   CONTRACT_DETAILS.staking.address
    // );
    // const web3 = await getWeb3();
    const web3 = await getWeb3Instance();
    const methods = new web3.eth.Contract(CONTRACT_DETAILS.staking.abi, CONTRACT_DETAILS.staking.address).methods;

    //   await  connectWithMetamask()
    const connectedAddress = await connectMetamask();
    const tokens = await methods
      .getKGCAmount(web3.utils.toWei(`${usdtPrice || 0}`))
      .call({ from: connectedAddress });
    return web3.utils.fromWei(tokens, "ether");
  } catch (err) {
    console.log(err, "error=>");
  }
};
export const kgcToUSDT = async (kgc = 0) => {
  try {
    // const methods = await getContractMethods(
    //   CONTRACT_DETAILS.staking.abi,
    //   CONTRACT_DETAILS.staking.address
    // );
    const web3 = await getWeb3Instance();
    const methods = new web3.eth.Contract(CONTRACT_DETAILS.staking.abi, CONTRACT_DETAILS.staking.address).methods;
    const tokens = await methods
      .getKGCPrice(web3.utils.toWei(`${kgc || 0}`))
      .call({});
    return web3.utils.fromWei(tokens, "ether");
  } catch (err) {
    console.log(err, "error=>");
  }
};


export const kgcBalance = async (address) => {
  try {
    
    const web3 = await getWeb3Instance();
    const methods = new web3.eth.Contract(CONTRACT_DETAILS_KGC.kgc.abi, CONTRACT_DETAILS_KGC.kgc.address).methods;
    const kgcTokens = await methods
      .balanceOf(address)
      .call({});
    return web3.utils.fromWei(kgcTokens, "ether");
  } catch (err) {
    console.log(err, "error=>");
  }
};
