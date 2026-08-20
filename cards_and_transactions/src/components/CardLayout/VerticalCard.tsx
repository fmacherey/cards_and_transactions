import styles from "./styles.module.css";

type VerticalCardProps = {
  children: React.ReactNode;
};

export const VerticalCard = ({ children }: VerticalCardProps) => {
  return <div className={styles.verticalCart}>{children}</div>;
};
