import { API } from "./config";

export const CLE = "jeton";

export const jeton = () => sessionStorage.getItem(CLE);

export const setJeton = (j) => {
  if (j == null) sessionStorage.removeItem(CLE);
  else sessionStorage.setItem(CLE, j);
};
