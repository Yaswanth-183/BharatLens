// src/services/api.js
// Connects your React frontend to the BharatLens FastAPI backend.
// Base URL comes from .env — set VITE_API_URL in production.

import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// ─── FRAUD ────────────────────────────────────────────────────────────────────

/**
 * Analyze a UPI transaction for fraud.
 * @param {{ amount: number, upi_id: string, location: string, device: string }} data
 * @returns FraudResult
 */
export const analyzeTransaction = async (data) => {
  const res = await api.post("/api/v1/fraud/analyze", data);
  return res.data;
};

// ─── CREDIT ───────────────────────────────────────────────────────────────────

/**
 * Get alternative credit score for rural user.
 * @param {{ name, state, occupation, recharge, bill_history, income, savings }} data
 * @returns CreditResult
 */
export const getCreditScore = async (data) => {
  const res = await api.post("/api/v1/credit/score", data);
  return res.data;
};

// ─── CHAT ─────────────────────────────────────────────────────────────────────

/**
 * Send message to vernacular chatbot.
 * @param {{ message: string, language: string, credit_score?: number, loan_amount?: number }} data
 * @returns ChatResult
 */
export const sendChatMessage = async (data) => {
  const res = await api.post("/api/v1/chat/message", data);
  return res.data;
};

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

/**
 * Fetch live stats for banker dashboard metric cards.
 * @returns { transactions_today, fraud_prevented, avg_latency_ms, f1_score, flagged_count }
 */
export const getDashboardStats = async () => {
  const res = await api.get("/api/v1/dashboard/stats");
  return res.data;
};

/**
 * Fetch live transaction feed for banker dashboard table.
 * @returns Transaction[]
 */
export const getLiveTransactions = async () => {
  const res = await api.get("/api/v1/dashboard/transactions");
  return res.data;
};

export default api;
