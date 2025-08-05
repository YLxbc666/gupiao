import Image from "next/image";
import styles from "./page.module.css";
import Chart from "./components/chart/chart";
import TableView from "./components/table/table";

export default function Home() {
  return (
    <div className={styles["home-container"]}>
      <div>
        <div className={styles["main-header"]}>三商壽（2867）</div>
        <div className={styles["main-chart"]}>
          <Chart />
        </div>
        <div className={styles["main-table"]}>
          <TableView />
        </div>
      </div>
    </div>
  );
}
