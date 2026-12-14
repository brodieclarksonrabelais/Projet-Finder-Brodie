export const CLE = "jeton";

export const jeton = (): string | null => sessionStorage.getItem(CLE);

export const setJeton = (j: string | null | undefined): void => {
  if (j == null) sessionStorage.removeItem(CLE);
  else sessionStorage.setItem(CLE, j);
};
