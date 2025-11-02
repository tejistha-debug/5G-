// src/pages/Ainsights.jsx
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Random AI-style insights
const summaries = [
  "📈 Network demand is projected to grow steadily over the next 6 months due to increased IoT adoption.",
  "⚡ Peak usage hours are shifting towards evenings, suggesting higher consumer streaming and gaming activity.",
  "📉 Churn risk is highest in the Basic Plan users, indicating opportunities to upsell Pro features.",
  "💡 Enterprise adoption of private 5G networks is driving strong revenue opportunities in B2B services.",
  "🌐 AI predicts voice usage will continue to decline, with data services becoming the dominant revenue driver.",
];

const AIInsights = () => {
  // Pick a random summary on load
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * summaries.length);
    setSummary(summaries[randomIndex]);
  }, []);

  // Mock forecast data
  const forecastData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 4600 },
    { month: "Mar", revenue: 5200 },
    { month: "Apr", revenue: 6000 },
    { month: "May", revenue: 7200 },
    { month: "Jun", revenue: 8500 },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">🤖 AI Insights</h1>

      {/* Dynamic AI Summary */}
      <div className="bg-[#1B263B] dark:bg-[#DEDED0] p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-2">AI Summary</h2>
        <p className="text-lg">{summary}</p>
      </div>

      {/* Forecasting */}
      <div className="bg-[#1B263B] dark:bg-[#DEDED0] p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Revenue Forecast</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#BABF8F"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AIInsights;
