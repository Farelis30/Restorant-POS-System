import styles from "./loading-dots.module.css";

const LoadingDots = ({
  style = "bg-orange-500 scale-[1.5]",
}: {
  style?: string;
}) => {
  return (
    <span
      className={`${styles.loading} absolute right-[10%] bottom-[10%] gap-5`}
    >
      <span className={`${style}`} />
      <span className={`${style}`} />
      <span className={`${style}`} />
    </span>
  );
};

export default LoadingDots;
