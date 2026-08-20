type CnProps = (string | undefined | null | false)[];
export const cn = (...classes: CnProps): string => {
  return classes.filter(Boolean).join(" ");
};
