import React, { useState, useEffect } from "react";
import TransactionDetails from "../components/TransactionDetails";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { getDashboardStats, getLiveTransactions } from "../services/api";
import {
  Activity, ShieldCheck, Zap, BarChart3,
  Filter, ArrowUpRight, MapPin, RefreshCw,
} from "lucide-react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer,
} from "recharts";

const StatCard = ({ item, loading }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white dark:bg-surface p-6 rounded-card border border-neutral/10 shadow-sm"
  >
    {loading ? (
      <div className="animate-pulse space-y-3">
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-8 bg-gray-200 rounded w-3/4" />
      </div>
    ) : (
      <>
        <div className="flex justify-between mb-3">
          <div className={item.color}>{item.icon}</div>
          <span className="text-xs text-primary flex items-center gap-0.5 font-bold">
            <ArrowUpRight size={12} /> Live
          </span>
        </div>
        <p className="text-neutral text-sm font-medium">{item.label}</p>
        <h3 className="text-2xl font-bold text-text-primary mt-1">{item.value}</h3>
      </>
    )}
  </motion.div>
);

const BankerDashboard = () => {
  const [selectedTx, setSelectedTx] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all | flagged | safe
  const [search, setSearch] = useState('');
  const [blockedIds, setBlockedIds] = useState([]);
  const [allowedIds, setAllowedIds] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [s, t] = await Promise.all([getDashboardStats(), getLiveTransactions()]);
      setStats(s);
      setTransactions(t);
    } catch {
      // fallback static data if backend not running
      setStats({ transactions_today: 1245, fraud_prevented: "₹2.3L", avg_latency_ms: 120, f1_score: 94.2 });
      setTransactions([
        { id: 1, user: "Arjun Mehta", merchant: "Reliance Digital", loc: "Mumbai", amount: "45,000", risk: 8.2, time: "2 mins ago" },
        { id: 2, user: "Sita Devi", merchant: "Kirana Store", loc: "Patna", amount: "1,200", risk: 1.4, time: "5 mins ago" },
        { id: 3, user: "Rahul Singh", merchant: "Amazon", loc: "Delhi", amount: "12,500", risk: 4.1, time: "12 mins ago" },
        { id: 4, user: "Priya K", merchant: "Jewellery Shop", loc: "Chennai", amount: "89,000", risk: 9.5, time: "15 mins ago" },
        { id: 5, user: "Amit Shah", merchant: "Petrol Pump", loc: "Ahmedabad", amount: "3,200", risk: 2.1, time: "22 mins ago" },
        { id: 6, user: "Ravi Kumar", merchant: "Unknown UPI", loc: "Jamtara", amount: "18,500", risk: 9.1, time: "35 mins ago" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleBlock = (id) => {
    setBlockedIds((prev) => [...prev, id]);
    setSelectedTx(null);
  };

  const handleAllow = (id) => {
    setAllowedIds((prev) => [...prev, id]);
    setSelectedTx(null);
  };

  const STATS_CONFIG = stats ? [
    { label: "Transactions Today", value: stats.transactions_today.toLocaleString(), icon: <Activity size={20} />, color: "text-blue-500" },
    { label: "Fraud Prevented", value: stats.fraud_prevented, icon: <ShieldCheck size={20} />, color: "text-primary" },
    { label: "Avg Latency", value: `${stats.avg_latency_ms}ms`, icon: <Zap size={20} />, color: "text-yellow-500" },
    { label: "F1 Score", value: `${stats.f1_score}%`, icon: <BarChart3 size={20} />, color: "text-purple-500" },
  ] : [];

  const RADAR_DATA = selectedTx ? [
    { subject: "Location", A: selectedTx.risk * 11 },
    { subject: "Velocity", A: selectedTx.risk * 9 },
    { subject: "Device", A: selectedTx.risk * 10 },
    { subject: "Behavior", A: selectedTx.risk * 12 },
    { subject: "Time", A: selectedTx.risk * 8 },
    { subject: "Network", A: selectedTx.risk * 7 },
  ] : [
    { subject: "Location", A: 60 }, { subject: "Velocity", A: 50 },
    { subject: "Device", A: 55 }, { subject: "Behavior", A: 65 },
    { subject: "Time", A: 45 }, { subject: "Network", A: 40 },
  ];

  // Filter + search
  const visibleTransactions = transactions.filter((tx) => {
    const matchSearch = tx.user.toLowerCase().includes(search.toLowerCase()) ||
      tx.merchant.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all' ? true :
      filter === 'flagged' ? tx.risk > 6 :
      tx.risk <= 6;
    return matchSearch && matchFilter;
  });

  const getTxStatus = (id) => {
    if (blockedIds.includes(id)) return 'blocked';
    if (allowedIds.includes(id)) return 'allowed';
    return 'pending';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 bg-background min-h-screen"
    >
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Banker Dashboard</h1>
          <p className="text-sm text-neutral">Live fraud monitoring & transaction analysis</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input
            placeholder="Search user or merchant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-neutral/20 p-2 px-3 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-primary/20 w-48"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-neutral/20 p-2 px-3 rounded-lg text-sm bg-white outline-none"
          >
            <option value="all">All Transactions</option>
            <option value="flagged">Flagged Only</option>
            <option value="safe">Safe Only</option>
          </select>
          <button
            onClick={fetchData}
            className="border border-neutral/20 px-3 py-2 rounded-lg flex items-center gap-1 text-sm font-medium hover:bg-gray-50 transition-all"
          >
            <RefreshCw size={14} /> Refresh
          </button>
          <button
            onClick={() => navigate("/analyze")}
            className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md shadow-primary/20 hover:bg-primary/90 transition-all"
          >
            + Analyze New
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {loading
          ? [1, 2, 3, 4].map((i) => <StatCard key={i} loading />)
          : STATS_CONFIG.map((s, i) => <StatCard key={i} item={s} />)
        }
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* Transaction table */}
        <div className="lg:w-2/3 bg-white dark:bg-surface rounded-card shadow-sm border border-neutral/10 overflow-hidden">
          <div className="p-4 border-b border-neutral/10 flex items-center justify-between">
            <h2 className="font-bold text-text-primary">Live Transactions</h2>
            <span className="flex items-center gap-1.5 text-xs font-bold text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Live
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-background text-xs uppercase tracking-wide">
                <tr>
                  <th className="p-3 text-left text-neutral font-bold">User</th>
                  <th className="p-3 text-left text-neutral font-bold">Location</th>
                  <th className="p-3 text-left text-neutral font-bold">Amount</th>
                  <th className="p-3 text-left text-neutral font-bold">Risk</th>
                  <th className="p-3 text-left text-neutral font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                {visibleTransactions.map((tx) => {
                  const status = getTxStatus(tx.id);
                  return (
                    <motion.tr
                      key={tx.id}
                      onClick={() => status === 'pending' && setSelectedTx(tx)}
                      whileHover={{ backgroundColor: 'rgba(0,0,0,0.01)' }}
                      className={`border-t border-neutral/5 transition-colors ${
                        status === 'pending' ? 'cursor-pointer' : 'cursor-default opacity-60'
                      } ${tx.risk > 6 && status === 'pending' ? 'border-l-4 border-l-danger' : ''}`}
                    >
                      <td className="p-3">
                        <p className="font-bold text-text-primary text-sm">{tx.user}</p>
                        <p className="text-xs text-neutral">{tx.merchant} · {tx.time}</p>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1 text-sm text-neutral">
                          <MapPin size={13} /> {tx.loc}
                        </div>
                      </td>
                      <td className="p-3 font-bold text-text-primary">₹{tx.amount}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-white text-xs font-bold ${
                          tx.risk > 7 ? 'bg-danger' : tx.risk > 4 ? 'bg-warning' : 'bg-primary'
                        }`}>
                          {tx.risk}
                        </span>
                      </td>
                      <td className="p-3">
                        {status === 'blocked' && (
                          <span className="text-xs font-bold px-2 py-1 bg-danger/10 text-danger rounded-full">Blocked</span>
                        )}
                        {status === 'allowed' && (
                          <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded-full">Allowed</span>
                        )}
                        {status === 'pending' && tx.risk > 6 && (
                          <span className="text-xs font-bold px-2 py-1 bg-warning/10 text-warning rounded-full">Review</span>
                        )}
                        {status === 'pending' && tx.risk <= 6 && (
                          <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded-full">Safe</span>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
            {visibleTransactions.length === 0 && (
              <div className="p-10 text-center text-neutral">No transactions match your filter.</div>
            )}
          </div>
        </div>

        {/* Radar chart */}
        <div className="lg:w-1/3 bg-white dark:bg-surface p-5 rounded-card shadow-sm border border-neutral/10">
          <h2 className="font-bold text-text-primary mb-1">Risk Radar</h2>
          <p className="text-xs text-neutral mb-4">
            {selectedTx ? `Showing: ${selectedTx.user}` : 'Click a transaction to inspect'}
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="#E5E5E5" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#888780' }} />
                <Radar
                  dataKey="A"
                  fill={selectedTx?.risk > 6 ? '#E24B4A' : '#1D9E75'}
                  fillOpacity={0.35}
                  stroke={selectedTx?.risk > 6 ? '#E24B4A' : '#1D9E75'}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          {selectedTx && (
            <div className="mt-4 space-y-2">
              <div className="flex gap-2">
                <button
                  onClick={() => handleBlock(selectedTx.id)}
                  className="flex-1 bg-danger text-white py-2.5 rounded-xl font-bold text-sm hover:bg-danger/90 transition-all"
                >
                  Block
                </button>
                <button
                  onClick={() => handleAllow(selectedTx.id)}
                  className="flex-1 bg-primary text-white py-2.5 rounded-xl font-bold text-sm hover:bg-primary/90 transition-all"
                >
                  Allow
                </button>
              </div>
              <button
                onClick={() => navigate('/analyze', { state: selectedTx })}
                className="w-full border border-neutral/20 py-2.5 rounded-xl font-bold text-sm text-neutral hover:bg-gray-50 transition-all"
              >
                Deep Analyze →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Side panel */}
      {selectedTx && (
        <TransactionDetails
          transaction={selectedTx}
          onClose={() => setSelectedTx(null)}
          onBlock={() => handleBlock(selectedTx.id)}
          onAllow={() => handleAllow(selectedTx.id)}
        />
      )}
    </motion.div>
  );
};

export default BankerDashboard;