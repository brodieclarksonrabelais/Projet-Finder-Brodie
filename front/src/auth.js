import { API } from "./config";

const CLE = "jeton";

export const jeton = () => sessionStorage.getItem(CLE);

export const setJeton = (j) => {
  if (j == null) sessionStorage.removeItem(CLE);
  else sessionStorage.setItem(CLE, j);
};

export const supprimerJeton = () => {
  sessionStorage.removeItem(CLE);
};
