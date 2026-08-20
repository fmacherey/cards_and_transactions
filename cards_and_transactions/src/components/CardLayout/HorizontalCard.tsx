import { cn } from "../../helpers/cn";
import styles from "./styles.module.css";

type HorizontalCardProps = {
  children: React.ReactNode;
  layout?: "space-between";
};

export const HorizontalCard = ({ children, layout }: HorizontalCardProps) => {
  return (
    <div
      className={cn(
        styles.horizontalCart,
        layout === "space-between" && styles.spaceBetween,
      )}
    >
      {children}
    </div>
  );
};
