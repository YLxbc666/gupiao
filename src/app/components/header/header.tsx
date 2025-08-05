import styles from "./header.module.css";

export default function Header() {
  return (
    <div className={styles.header}>
      <div className={styles["search-container"]}>
        <input
          className={styles["search-form-input"]}
          type="search"
          name="stockid"
          placeholder="輸入台／美股代號，查看公司價值"
        />
        <button className={styles["search-button"]} type="button">
          <svg
            className={styles["search-icon"]}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
