import { cn } from "../../helpers/cn";
import styles from "./styles.module.css";

type CardProps = {
  isActive?: boolean;
  children: React.ReactNode;
};

export const Card = ({ isActive = false, children }: CardProps) => {
  return (
    <div className={cn(styles.container, isActive && styles.containerActive)}>
      {children}
    </div>
  );
};
