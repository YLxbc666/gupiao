"use client";

import { useState, useEffect } from "react";
import Typography from "@mui/material/Typography";
import { BarPlot } from "@mui/x-charts/BarChart";
import { LineHighlightPlot, LinePlot } from "@mui/x-charts/LineChart";
import { ChartContainer } from "@mui/x-charts/ChartContainer";
import { AllSeriesType } from "@mui/x-charts/models";
import { ChartsXAxis } from "@mui/x-charts/ChartsXAxis";
import { ChartsYAxis } from "@mui/x-charts/ChartsYAxis";
import { ChartsTooltip } from "@mui/x-charts/ChartsTooltip";
import { ChartsAxisHighlight } from "@mui/x-charts/ChartsAxisHighlight";
import { fetchChartData } from "../../../api/chart_data";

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

export default function Chart() {
  const [stockData, setStockData] = useState<StockRevenueData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  // 準備圖表數據 - 只包含月营收和月均价
  const series: AllSeriesType[] = [
    {
      type: "bar",
      yAxisId: "revenue",
      id: "monthlyRevenue",
      label: "月营收",
      color: "#FFA726", // 橙色
      data: stockData.map((item) => item.revenue / 1000), // 转换为千元
    },
    {
      type: "line",
      yAxisId: "price",
      id: "stockPrice",
      color: "#EF5350", // 红色
      label: "月均价",
      data: stockData.map(
        (item, index) => 300 + index * 2 + Math.random() * 100
      ), // 模拟股价
    },
  ];

  return (
    <div style={{ width: "100%", padding: "16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div>每月营收</div>
        <div>近5年</div>
      </div>

      <div>
        <ChartContainer
          series={series}
          width={900}
          height={500}
          xAxis={[
            {
              id: "date",
              data: stockData.map((item) => new Date(item.date)),
              scaleType: "band",
              valueFormatter: (value) =>
                value.toLocaleDateString("zh-CN", {
                  year: "2-digit",
                  month: "2-digit",
                }),
            },
          ]}
          yAxis={[
            {
              id: "revenue",
              scaleType: "linear",
              position: "left",
              valueFormatter: (value) => `${value.toFixed(0)}千元`,
            },
            {
              id: "price",
              scaleType: "linear",
              position: "right",
              valueFormatter: (value) => `${value.toFixed(0)}元`,
            },
          ]}
        >
          <ChartsAxisHighlight x="line" />
          <BarPlot />
          <LinePlot />
          <LineHighlightPlot />

          <ChartsXAxis
            axisId="date"
            tickLabelStyle={{
              fontSize: 12,
              angle: -45,
              textAnchor: "end",
            }}
            label="月份"
          />

          <ChartsYAxis
            axisId="revenue"
            label="营收 (千元)"
            tickLabelStyle={{ fontSize: 10 }}
          />

          <ChartsYAxis
            axisId="price"
            label="股价 (元)"
            tickLabelStyle={{ fontSize: 10 }}
          />

          <ChartsTooltip />
        </ChartContainer>
      </div>
    </div>
  );
}
