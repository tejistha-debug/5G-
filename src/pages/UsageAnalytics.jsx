// src/pages/UsageAnalytics.jsx
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

const UsageAnalytics = () => {
  // Mock Data
  const dailyUsage = [
    { day: "Mon", data: 120 },
    { day: "Tue", data: 200 },
    { day: "Wed", data: 150 },
    { day: "Thu", data: 180 },
    { day: "Fri", data: 250 },
    { day: "Sat", data: 300 },
    { day: "Sun", data: 220 },
  ];

  const planUsage = [
    { plan: "Basic", users: 1200 },
    { plan: "Pro", users: 800 },
    { plan: "Enterprise", users: 450 },
  ];

  const serviceSplit = [
    { name: "5G Data", value: 45 },
    { name: "IoT Devices", value: 25 },
    { name: "Private 5G", value: 15 }, // updated from "Voice"
    { name: "Other", value: 15 },
  ];

  // Adjusted COLORS so "Other" is a darker gray
  const COLORS = ["#BABF8F", "#415A77", "#1B263B", "#9A9A88"];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">📊 Usage Analytics</h1>

      {/* Line Chart - Daily Usage */}
      <div className="bg-[#1B263B] dark:bg-[#DEDED0] p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Daily Data Usage</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyUsage}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="data" stroke="#BABF8F" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart - Plan Distribution */}
      <div className="bg-[#1B263B] dark:bg-[#DEDED0] p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Plan Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={planUsage}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="plan" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#415A77" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart - Service Split */}
      <div className="bg-[#1B263B] dark:bg-[#DEDED0] p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Service Split</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={serviceSplit}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#BABF8F"
              label
            >
              {serviceSplit.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UsageAnalytics;

