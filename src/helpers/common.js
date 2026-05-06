import { ONE_USDC } from "./constant";

export const kgcToUSDC = (kgc) => {
  const result = Number(kgc) * Number(ONE_USDC);
  return result;
};
