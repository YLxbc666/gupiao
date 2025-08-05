"use client";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useState, useEffect } from "react";
import { fetchChartData } from "../../../api/chart_data";
import Typography from "@mui/material/Typography";

// 定义API返回的数据类型
interface StockRevenueData {
  date: string;
  stock_id: string;
  revenue: number;
  revenue_month: number;
  revenue_year: number;
}

interface ApiResponse {
  msg: string;
  status: number;
  data: StockRevenueData[];
}

export default function TableView() {
  const [stockData, setStockData] = useState<StockRevenueData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 计算年增长率的函数
  const calculateYearOverYearGrowth = (data: StockRevenueData[]) => {
    return data.map((currentItem) => {
      const currentDate = new Date(currentItem.date);
      const currentYear = currentDate.getFullYear();
      const currentMonth = currentDate.getMonth();

      // 查找去年同月的数据
      const lastYearSameMonth = data.find((item) => {
        const itemDate = new Date(item.date);
        return (
          itemDate.getFullYear() === currentYear - 1 &&
          itemDate.getMonth() === currentMonth
        );
      });

      if (lastYearSameMonth && lastYearSameMonth.revenue > 0) {
        const growthRate =
          (currentItem.revenue / lastYearSameMonth.revenue - 1) * 100;
        return {
          ...currentItem,
          yearOverYearGrowth: growthRate,
        };
      }

      return {
        ...currentItem,
        yearOverYearGrowth: null,
      };
    });
  };

  // 获取图表数据
  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const response = await fetchChartData();

        if (response.success && response.data) {
          const apiData = response.data as ApiResponse;
          if (apiData.data && Array.isArray(apiData.data)) {
            setStockData(apiData.data);
          } else {
            setError("数据格式不正确");
          }
        } else {
          setError(response.error || "获取数据失败");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "未知错误");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading) {
    return (
      <div style={{ width: "100%", textAlign: "center", padding: "20px" }}>
        <Typography>加载中...</Typography>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ width: "100%", textAlign: "center", padding: "20px" }}>
        <Typography color="error">错误: {error}</Typography>
      </div>
    );
  }

  if (!stockData || stockData.length === 0) {
    return (
      <div style={{ width: "100%", textAlign: "center", padding: "20px" }}>
        <Typography>暂无数据</Typography>
      </div>
    );
  }

  // 计算包含年增长率的数据，并按日期倒序排列（最新的在前面）
  const dataWithGrowth = calculateYearOverYearGrowth(stockData).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div style={{ width: "100%", padding: "16px" }}>
      <TableContainer
        component={Paper}
        sx={{
          maxHeight: 400,
          maxWidth: "100%",
          overflow: "auto",
        }}
      >
        <Table
          stickyHeader
          sx={{ minWidth: 650 }}
          aria-label="stock revenue table"
        >
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  backgroundColor: "#f5f5f5",
                  fontWeight: "bold",
                  borderRight: "1px solid #e0e0e0",
                  position: "sticky",
                  left: 0,
                  zIndex: 1100,
                  minWidth: 150,
                }}
              >
                年度月份
              </TableCell>
              {dataWithGrowth.map((item) => (
                <TableCell
                  key={item.date}
                  align="center"
                  sx={{
                    backgroundColor: "#f5f5f5",
                    fontWeight: "bold",
                    minWidth: 120,
                    whiteSpace: "nowrap",
                  }}
                >
                  {new Date(item.date)
                    .toLocaleDateString("zh-CN", {
                      year: "numeric",
                      month: "2-digit",
                    })
                    .replace("/", "")
                    .replace("/", "")}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {/* 每月营收行 */}
            <TableRow>
              <TableCell
                component="th"
                scope="row"
                sx={{
                  backgroundColor: "#f9f9f9",
                  fontWeight: "bold",
                  borderRight: "1px solid #e0e0e0",
                  position: "sticky",
                  left: 0,
                  zIndex: 1000,
                }}
              >
                每月营收
              </TableCell>
              {dataWithGrowth.map((item) => (
                <TableCell
                  key={`revenue-${item.date}`}
                  align="center"
                  sx={{
                    fontFamily: "monospace",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.revenue.toLocaleString("zh-CN")}
                </TableCell>
              ))}
            </TableRow>

            {/* 单月营收年增率行 */}
            <TableRow>
              <TableCell
                component="th"
                scope="row"
                sx={{
                  backgroundColor: "#f9f9f9",
                  fontWeight: "bold",
                  borderRight: "1px solid #e0e0e0",
                  position: "sticky",
                  left: 0,
                  zIndex: 1000,
                }}
              >
                单月营收年增率 (%)
              </TableCell>
              {dataWithGrowth.map((item) => (
                <TableCell
                  key={`growth-${item.date}`}
                  align="center"
                  sx={{
                    fontFamily: "monospace",
                    whiteSpace: "nowrap",
                    color:
                      item.yearOverYearGrowth !== null
                        ? item.yearOverYearGrowth >= 0
                          ? "#4caf50"
                          : "#f44336"
                        : "#666",
                  }}
                >
                  {item.yearOverYearGrowth !== null
                    ? item.yearOverYearGrowth.toFixed(2)
                    : "--"}
                </TableCell>
              ))}
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
