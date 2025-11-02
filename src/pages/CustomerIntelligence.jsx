import React from "react";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";

const CustomerIntelligence = () => {
  // Mock Data
  const segments = [
    { name: "Prepaid", value: 400 },
    { name: "Postpaid", value: 300 },
    { name: "Enterprise", value: 200 },
  ];

  const COLORS = ["#BABF8F", "#415A77", "#1B263B"];

  const trends = [
    { month: "Jan", customers: 1200 },
    { month: "Feb", customers: 1400 },
    { month: "Mar", customers: 1350 },
    { month: "Apr", customers: 1600 },
  ];

  const customers = [
    { id: "CUST001", plan: "Prepaid", usage: "12GB", lastActive: "2h ago", status: "Active" },
    { id: "CUST002", plan: "Postpaid", usage: "45GB", lastActive: "1d ago", status: "Active" },
    { id: "CUST003", plan: "Enterprise", usage: "100GB", lastActive: "5d ago", status: "Dormant" },
  ];

  return (
    <div className="p-6 space-y-8 text-lg">
     {/* Top Overview Table */}
<div className="p-6 rounded-2xl shadow bg-[#1B263B] text-[#DEDED0]">
  <h3 className="text-xl font-semibold mb-6">Key Metrics</h3>
  <table className="w-full text-center border-collapse">
    <thead>
      <tr className="border-b border-[#415A77] text-lg">
        <th className="p-4">Total Customers</th>
        <th className="p-4">Active Users</th>
        <th className="p-4">Churn Rate</th>
        <th className="p-4">ARPU</th>
      </tr>
    </thead>
    <tbody>
      <tr className="text-2xl font-bold">
        <td className="p-4">2,100</td>
        <td className="p-4">1,750</td>
        <td className="p-4">5.2%</td>
        <td className="p-4">$12.5</td>
      </tr>
    </tbody>
  </table>
</div>
      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Segmentation Pie Chart */}
        <div className="p-6 rounded-2xl shadow bg-[#0D1B2A]">
          <h3 className="text-lg font-semibold mb-4 text-[#DEDED0]">Customer Segments</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={segments}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {segments.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Trends Line Chart */}
        <div className="p-6 rounded-2xl shadow bg-[#0D1B2A]">
          <h3 className="text-lg font-semibold mb-4 text-[#DEDED0]">Customer Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="customers" stroke="#BABF8F" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Customer Table */}
      <div className="p-6 rounded-2xl shadow bg-[#0D1B2A] text-[#DEDED0]">
        <h3 className="text-lg font-semibold mb-4">Customer List</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#415A77]">
              <th className="p-3">ID</th>
              <th className="p-3">Plan</th>
              <th className="p-3">Usage</th>
              <th className="p-3">Last Active</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((cust) => (
              <tr key={cust.id} className="border-b border-[#415A77] hover:bg-[#1B263B]">
                <td className="p-5">{cust.id}</td>
                <td className="p-5">{cust.plan}</td>
                <td className="p-5">{cust.usage}</td>
                <td className="p-5">{cust.lastActive}</td>
                <td className={`p-5 ${cust.status === "Active" ? "text-green-400" : "text-red-400"}`}>
                  {cust.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerIntelligence;

