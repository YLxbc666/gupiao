"use client";

import { useState } from "react";

// 客户端数据获取函数

export interface ChartDataResponse {
  success: boolean;
  data?: {
    data: {
      date: string;
      revenue: number;
    }[];
  };
  error?: string;
  message: string;
}

// 获取图表数据
export async function fetchChartData(): Promise<ChartDataResponse> {
  try {
    const response = await fetch(`/api/chart-data`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.log("获取图表数据失败", response);
    }

    const data: ChartDataResponse = await response.json();
    return data;
  } catch (error) {
    console.error("获取图表数据失败:", error);
    return {
      success: false,
      error: "网络请求失败",
      message: error instanceof Error ? error.message : "未知错误",
    };
  }
}

// 创建图表数据
export async function createChartData(payload: {
  stockCode: string;
  startDate?: string;
  endDate?: string;
}): Promise<ChartDataResponse> {
  try {
    const response = await fetch("/api/chart-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ChartDataResponse = await response.json();
    return data;
  } catch (error) {
    console.error("创建图表数据失败:", error);
    return {
      success: false,
      error: "网络请求失败",
      message: error instanceof Error ? error.message : "未知错误",
    };
  }
}
