//BankerDashBoard.jsx
import React, { useState } from "react";
import TransactionDetails from "../components/TransactionDetails";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ShieldCheck,
  Zap,
  BarChart3,
  Filter,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

// --- DATA ---
const STATS = [
  { label: "Transactions Today", value: "1,245", icon: <Activity size={20} />, color: "text-blue-600" },
  { label: "Fraud Prevented", value: "₹2.3L", icon: <ShieldCheck size={20} />, color: "text-green-600" },
  { label: "Avg Latency", value: "120ms", icon: <Zap size={20} />, color: "text-yellow-600" },
  { label: "F1 Score", value: "94%", icon: <BarChart3 size={20} />, color: "text-purple-600" },
];

const TRANSACTIONS = [
  { id: 1, user: "Arjun Mehta", merchant: "Reliance Digital", loc: "Mumbai", amount: "45,000", risk: 8.2, time: "2 mins ago" },
  { id: 2, user: "Sita Devi", merchant: "Kirana Store", loc: "Patna", amount: "1,200", risk: 1.4, time: "5 mins ago" },
  { id: 3, user: "Rahul Singh", merchant: "Amazon", loc: "Delhi", amount: "12,500", risk: 4.1, time: "12 mins ago" },
  { id: 4, user: "Priya K", merchant: "Jewellery Shop", loc: "Chennai", amount: "89,000", risk: 9.5, time: "15 mins ago" },
  { id: 5, user: "Amit Shah", merchant: "Petrol Pump", loc: "Ahmedabad", amount: "3,200", risk: 2.1, time: "22 mins ago" },
];

const RADAR_DATA = [
  { subject: "Location", A: 120 },
  { subject: "Velocity", A: 98 },
  { subject: "Device", A: 86 },
  { subject: "Behavior", A: 99 },
  { subject: "Time", A: 85 },
  { subject: "Network", A: 65 },
];

const StatCard = ({ item }) => (
<motion.div
  whileHover={{ 
    y: -5,
    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)"
  }}
  whileTap={{ scale: 0.98 }}
  className="bg-white p-6 rounded-xl border"
>    <div className="flex justify-between mb-3">
      <div className={`${item.color}`}>{item.icon}</div>
      <span className="text-xs text-green-600 flex items-center">
        <ArrowUpRight size={12} /> 12%
      </span>
    </div>
    <p className="text-gray-500 text-sm">{item.label}</p>
    <h3 className="text-2xl font-bold text-gray-800">{item.value}</h3>
</motion.div>);

const BankerDashboard = () => {
  const [selectedTx, setSelectedTx] = useState(null);
  const navigate = useNavigate(); // 🔥

  return (
    <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="p-6 bg-gray-50 min-h-screen"
  >
      
      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <div className="flex gap-2">
          <input
            placeholder="Search..."
            className="border p-2 rounded-lg"
          />

          <button className="border px-4 rounded-lg flex items-center gap-1">
            <Filter size={16} /> Filter
          </button>

          {/* 🔥 ANALYZE BUTTON */}
          <button
            onClick={() => navigate("/analyze")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Analyze
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {STATS.map((s, i) => (
          <StatCard key={i} item={s} />
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* TRANSACTIONS */}
        <div className="lg:w-2/3 bg-white rounded-xl shadow">
          <table className="w-full">
            <thead className="bg-gray-100 text-sm">
              <tr>
                <th className="p-3 text-left">User</th>
                <th>Location</th>
                <th>Amount</th>
                <th>Risk</th>
              </tr>
            </thead>
            <tbody>
  {TRANSACTIONS.map((tx) => (
    <motion.tr
      key={tx.id}
      onClick={() => setSelectedTx(tx)}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`cursor-pointer hover:bg-gray-50 ${
        tx.risk > 7 ? "border-l-4 border-red-500" : ""
      }`}
    >
                  <td className="p-3">
                    <p className="font-bold">{tx.user}</p>
                    <p className="text-xs text-gray-500">{tx.merchant}</p>
                  </td>
                  <td>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin size={14} /> {tx.loc}
                    </div>
                  </td>
                  <td className="font-bold">₹{tx.amount}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-white text-xs ${
                        tx.risk > 7
                          ? "bg-red-500"
                          : tx.risk > 4
                          ? "bg-yellow-500"
                          : "bg-green-600"
                      }`}
                    >
                      {tx.risk}
                    </span>
                  </td>
</motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* RADAR */}
        <div className="lg:w-1/3 bg-white p-4 rounded-xl shadow">
          <h2 className="font-bold mb-2">Risk Analysis</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <Radar dataKey="A" fill="#1D9E75" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* PANEL */}
      {selectedTx && (
        <TransactionDetails
          transaction={selectedTx}
          onClose={() => setSelectedTx(null)}
        />
      )}
    </motion.div>
  );
};

export default BankerDashboard;