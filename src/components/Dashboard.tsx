import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const API_URL = "http://localhost:5000/api";

interface DashboardData {
  baseline_score: number;
  current_average: number;
  recent_scores: number[];
  trend: string;
}

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${API_URL}/dashboard/demo123`);
      setData(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setData({
        baseline_score: 70,
        current_average: 55,
        recent_scores: [60, 58, 55, 52, 55, 57, 56],
        trend: "stable",
      });
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading your wellness data...</div>;
  }

  const chartData =
    data?.recent_scores.map((score, index) => ({
      day: `Day ${index + 1}`,
      score: score,
      baseline: data.baseline_score,
    })) || [];

  return (
    <div className="dashboard">
      <h2>Your Wellness Dashboard</h2>

      <div className="summary-cards">
        <div className="card">
          <h3>Baseline Score</h3>
          <div className="score">{data?.baseline_score}</div>
          <p>Your emotional baseline before birth</p>
        </div>

        <div className="card">
          <h3>Current Average</h3>
          <div className="score">{data?.current_average}</div>
          <p>Your recent emotional state</p>
        </div>

        <div className="card">
          <h3>Trend</h3>
          <div className={`trend ${data?.trend}`}>{data?.trend}</div>
          <p>Your emotional direction</p>
        </div>
      </div>

      <div className="chart-container">
        <h3>7-Day Emotional Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#FFB6C1"
              strokeWidth={3}
              name="Your Score"
            />
            <Line
              type="monotone"
              dataKey="baseline"
              stroke="#8ECAE6"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Baseline"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="insights">
        <h3>Insights</h3>
        {data?.current_average && data?.baseline_score && (
          <div className="insight-card">
            {data.current_average < data.baseline_score - 15 ? (
              <p>
                Your emotional state has decreased from your baseline. Consider
                reaching out for support or trying some self-care activities.
              </p>
            ) : data.current_average > data.baseline_score + 10 ? (
              <p>
                You're doing well! Your emotional state is above your baseline.
                Keep up the good work.
              </p>
            ) : (
              <p>
                Your emotional state is stable around your baseline. Continue
                monitoring and practicing self-care.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
