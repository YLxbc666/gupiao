import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// 模拟图表数据
const mockChartData = {
  labels: ["1月", "2月", "3月", "4月", "5月", "6月"],
  datasets: [
    {
      label: "股价",
      data: [120, 135, 128, 142, 155, 148],
      borderColor: "rgb(75, 192, 192)",
      backgroundColor: "rgba(75, 192, 192, 0.2)",
      tension: 0.1,
    },
    {
      label: "成交量",
      data: [1200, 1350, 1280, 1420, 1550, 1480],
      borderColor: "rgb(255, 99, 132)",
      backgroundColor: "rgba(255, 99, 132, 0.2)",
      tension: 0.1,
    },
  ],
};

// GET 请求处理
export async function GET(request: NextRequest) {
  try {
    const response = await axios.get(
      `https://api.finmindtrade.com/api/v4/data?dataset=TaiwanStockMonthRevenue&&data_id=2867&&start_date=2019-01-01&&end_date=2023-06-30`,
      {
        headers: {
          Authorization:
            "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkYXRlIjoiMjAyNS0wOC0wNSAxNDoxNToxMiIsInVzZXJfaWQiOiJ5bDY2NjYiLCJpcCI6IjExOS43NC4xMDQuMjUyIn0.EPZCkwEVIkdLMFrkc9VAa6__A3UGMTjKVjCVa3WZbbE",
        },
      }
    );

    return NextResponse.json({
      success: true,
      data: response.data,
      message: "图表数据获取成功",
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "获取图表数据失败",
        message: error instanceof Error ? error.message : "未知错误",
      },
      { status: 500 }
    );
  }
}

// POST 请求处理
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { stockCode, startDate, endDate } = body;

    // 验证必需参数
    if (!stockCode) {
      return NextResponse.json(
        {
          success: false,
          error: "缺少必需参数",
          message: "股票代码不能为空",
        },
        { status: 400 }
      );
    }

    // 模拟处理POST请求的数据
    const responseData = {
      stockCode,
      startDate,
      endDate,
      data: mockChartData,
      generatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: responseData,
      message: "图表数据创建成功",
    });
  } catch (error) {
    console.error("POST API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "处理请求失败",
        message: error instanceof Error ? error.message : "未知错误",
      },
      { status: 500 }
    );
  }
}
