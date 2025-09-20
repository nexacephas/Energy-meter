import React from "react";
import useSmartMeterData from "../../firebase/useSmartMeterData";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FaBolt, FaCloud, FaPlug, FaPercentage } from "react-icons/fa";
import "./Dashboard.css";

const CARBON_LIMIT_KG = 400;
const CO2_PPM_THRESHOLD = 2000;
const EMISSION_FACTOR = 0.508; // kg CO₂ per kWh

const Dashboard = () => {
  const data = useSmartMeterData(); // hook fetches live data every second

  const stats = [
    { label: "Voltage", value: data.voltage, suffix: "V", icon: <FaBolt /> },
    { label: "Current", value: data.current, suffix: "A", icon: <FaBolt /> },
    { label: "Frequency", value: data.frequency, suffix: "Hz", icon: <FaBolt /> },
    { label: "Power Factor", value: data.powerFactor, suffix: "", icon: <FaPercentage /> },
    { label: "Power", value: data.power, suffix: "W", icon: <FaBolt /> },
    { label: "Energy", value: data.energy, suffix: "kWh", icon: <FaBolt /> },
    { label: "CO₂ Emissions", value: data.carbonEmission, suffix: "kg", icon: <FaCloud /> },
    { label: "Relay", value: data.relayState ? "ON" : "OFF", icon: <FaPlug /> },
    { label: "Carbon Safe", value: data.systemStatus.carbonSafe ? "Yes" : "No", icon: <FaCloud /> },
    { label: "Air Safe", value: data.systemStatus.airSafe ? "Yes" : "No", icon: <FaCloud /> },
    { label: "Emission Factor", value: EMISSION_FACTOR, suffix: "kg/kWh", icon: <FaCloud /> },
    { 
      label: "CO₂ from Energy", 
      value: (data.energy * EMISSION_FACTOR).toFixed(2), 
      suffix: "kg", 
      icon: <FaCloud /> 
    },
  ];

  return (
    <div className="dashboard">
      <h2>Energy & Carbon Dashboard (Latest Data)</h2>

      {/* Stats */}
      <div className="stats-row">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-details">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">
                {stat.value !== undefined ? stat.value : "--"} {stat.suffix || ""}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Energy Chart */}
        <div className="chart-container">
          <h3>Energy Consumption (Live)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.energyChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="x" tickFormatter={(t) => new Date(t).toLocaleTimeString()} />
              <YAxis label={{ value: "Energy (kWh)", angle: -90, position: "insideLeft" }} />
              <Tooltip labelFormatter={(t) => new Date(t).toLocaleTimeString()} />
              <Line 
                type="basis" 
                dataKey="y" 
                stroke="#007bff" 
                dot={false} 
                name="Energy" 
                isAnimationActive={true} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* CO₂ Chart */}
        <div className="chart-container">
          <h3>CO₂ Emissions (Live)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.carbonChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="x" tickFormatter={(t) => new Date(t).toLocaleTimeString()} />
              <YAxis label={{ value: "CO₂ (kg)", angle: -90, position: "insideLeft" }} />
              <Tooltip labelFormatter={(t) => new Date(t).toLocaleTimeString()} />
              <Line 
                type="basis" 
                dataKey="y" 
                stroke="#ff7300" 
                dot={false} 
                name="CO₂" 
                isAnimationActive={true} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
