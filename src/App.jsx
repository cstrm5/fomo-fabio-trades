import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", pnl: 120 },
  { name: "Tue", pnl: -40 },
  { name: "Wed", pnl: 300 },
  { name: "Thu", pnl: 180 },
  { name: "Fri", pnl: 420 },
];

const trades = [
  { pair: "NAS100", direction: "Buy", result: "+120" },
  { pair: "EURUSD", direction: "Sell", result: "-40" },
  { pair: "XAUUSD", direction: "Buy", result: "+300" },
  { pair: "NAS100", direction: "Sell", result: "+180" },
];

export default function App() {
  return (
    <div style={{ background: "#070a0f", color: "white", minHeight: "100vh", padding: 20 }}>
      <h1 style={{ fontSize: 28, fontWeight: "bold" }}>FOMO FABIO TRADES</h1>
      <p style={{ color: "#facc15" }}>ICT Concepts • Futures Scalping</p>

      {/* Stats */}
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div>Weekly PnL: +980</div>
        <div>Win Rate: 68%</div>
        <div>Trades: 24</div>
      </div>

      {/* Chart */}
      <div style={{ height: 300, marginTop: 30 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="pnl" stroke="#facc15" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Trades */}
      <h2 style={{ marginTop: 30 }}>Recent Trades</h2>
      <table style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Pair</th>
            <th>Direction</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t, i) => (
            <tr key={i}>
              <td>{t.pair}</td>
              <td>{t.direction}</td>
              <td>{t.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
