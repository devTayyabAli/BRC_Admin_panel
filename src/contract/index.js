const stakingAbi = require("./staking/abi.json");
const kgcAbi = require("./KGC/abi.json");

export const CONTRACT_DETAILS = {
  staking: {
    abi: stakingAbi,
    address: process.env.REACT_APP_MAIN_ADDRESS,
  },
};


export const CONTRACT_DETAILS_KGC = {
  kgc: {
    abi: kgcAbi,
    address:"0x5C76F44a5B2d6B085486Fd645A7982b3928F80bC" ,
  },
};