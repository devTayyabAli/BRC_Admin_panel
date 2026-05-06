// const CONTRACT_DETAILS = require("../contract/contractInfo");
// const Web3 = require("web3"); //install web3 version ^1.9.0
// const getWeb3 = () => {
//   const provider = process.env.CHAIN_STACK_HTTP_URL;
//   const web3 = new Web3(provider);
//   return web3;
// };
// const getAdminBlnc = async () => {
//   const web3 = await getWeb3();
//   const { abi, address } = CONTRACT_DETAILS.kgc;
//   const methods = await getContractMethods(abi, address);
//   const adminAddress = process.env.KGC_TOKENS_ADMIN_ADDRESS;
//   let blnc = await methods.balanceOf(adminAddress).call();
//   blnc = web3.utils.fromWei(`${blnc}`, "ether");
//   return blnc || 0;
// };
