import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { useEffect, useState } from "react";

function App() {

  const [data, setData] = useState(null);

  const [history, setHistory] = useState([]);

  useEffect(() => {

    const fetchData = async () => {

      try {

        const response = await fetch(
          "http://YOUR_IP:5000/analysis"
        );

        const result = await response.json();

        setData(result);

        setHistory((prev) => [
          ...prev.slice(-14),
          {
            time: new Date().toLocaleTimeString(),
            heart_rate: result.heart_rate,
            stress: result.stress,
            mental_fatigue: result.mental_fatigue,
            physical_fatigue: result.physical_fatigue,
          },
        ]);

      } catch (error) {
        console.log(error);
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);

  }, []);

  if (!data) {
    return (
      <div style={styles.loadingContainer}>
        <h1>Connecting to Wearable Stream...</h1>
      </div>
    );
  }

  const burnoutColor =
    data.burnout_risk === "High"
      ? "#ff4d4d"
      : data.burnout_risk === "Moderate"
        ? "#ffb84d"
        : "#00ff88";

  return (
    <div style={styles.page}>

      <div style={styles.phoneFrame}>

        <div style={styles.header}>

          <div>

            <h1
              style={{
                ...styles.title,
                maxWidth: "220px",
              }}
            >
              Cognitive Fatigue Detection
            </h1>

            <p style={styles.subtitle}>
              Live Wearable Biometric Analytics
            </p>

          </div>

          <div style={styles.liveContainer}>
            <div style={styles.liveDot}></div>
            <span>LIVE</span>
          </div>

        </div>

        <div style={styles.grid}>

          <div style={styles.card}>

            <h3 style={styles.cardTitle}>
              Heart Rate
            </h3>

            <h1 style={styles.mainValue}>
              {data.heart_rate}

              <span style={styles.unit}>
                BPM
              </span>
            </h1>

          </div>

          <div style={styles.card}>

            <h3 style={styles.cardTitle}>
              Stress
            </h3>

            <h1 style={styles.mainValue}>
              {data.stress}
            </h1>

          </div>

          <div style={styles.card}>

            <h3 style={styles.cardTitle}>
              SpO2
            </h3>

            <h1 style={styles.mainValue}>
              {data.spo2}

              <span style={styles.unit}>
                %
              </span>
            </h1>

          </div>

          <div
            style={{
              ...styles.card,
              border: `2px solid ${burnoutColor}`,
            }}
          >

            <h3 style={styles.cardTitle}>
              Burnout Risk
            </h3>

            <h1
              style={{
                ...styles.mainValue,
                color: burnoutColor,
              }}
            >
              {data.burnout_risk}
            </h1>

          </div>

        </div>

        <div style={styles.section}>

          <div style={styles.sectionHeader}>
            <h2>Mental Fatigue</h2>
            <h2>{data.mental_fatigue}%</h2>
          </div>

          <div style={styles.progressBarBg}>

            <div
              style={{
                ...styles.progressBar,
                width: `${Math.min(
                  data.mental_fatigue,
                  100
                )}%`,
                backgroundColor:
                  data.mental_fatigue > 75
                    ? "#ff4d4d"
                    : data.mental_fatigue > 50
                      ? "#ffb84d"
                      : "#8b5cf6",
              }}
            ></div>

          </div>

        </div>

        <div style={styles.section}>

          <div style={styles.sectionHeader}>
            <h2>Physical Fatigue</h2>
            <h2>{data.physical_fatigue}%</h2>
          </div>

          <div style={styles.progressBarBg}>

            <div
              style={{
                ...styles.progressBar,
                width: `${Math.min(
                  data.physical_fatigue,
                  100
                )}%`,
                backgroundColor:
                  data.physical_fatigue > 75
                    ? "#ff4d4d"
                    : data.physical_fatigue > 50
                      ? "#ffb84d"
                      : "#f59e0b",
              }}
            ></div>

          </div>

        </div>

        <div style={styles.chartContainer}>

          <h2 style={styles.chartTitle}>
            Heart Rate Trend
          </h2>

          <ResponsiveContainer width="100%" height={260}>

            <LineChart data={history}>

              <CartesianGrid stroke="#1e293b" />

              <XAxis dataKey="time" hide />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="heart_rate"
                stroke="#00e5ff"
                strokeWidth={4}
                dot={false}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        <div style={styles.chartContainer}>

          <h2 style={styles.chartTitle}>
            Stress Trend
          </h2>

          <ResponsiveContainer width="100%" height={260}>

            <LineChart data={history}>

              <CartesianGrid stroke="#1e293b" />

              <XAxis dataKey="time" hide />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="stress"
                stroke="#ff4d6d"
                strokeWidth={4}
                dot={false}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        <div style={styles.recommendationCard}>

          <h2 style={styles.chartTitle}>
            AI Recovery Suggestions
          </h2>

          {data.burnout_risk === "High" ? (

            <ul style={styles.list}>
              <li>High stress accumulation detected</li>
              <li>Recommend hydration and recovery break</li>
              <li>Reduce prolonged cognitive workload</li>
            </ul>

          ) : data.burnout_risk === "Moderate" ? (

            <ul style={styles.list}>
              <li>Mild fatigue buildup detected</li>
              <li>Short recovery interval recommended</li>
              <li>Monitor sustained stress trend</li>
            </ul>

          ) : (

            <ul style={styles.list}>
              <li>Biometric stability within healthy range</li>
              <li>Recovery metrics are stable</li>
              <li>Low burnout probability detected</li>
            </ul>

          )}

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    backgroundColor: "#000000",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "Inter, Arial",
  },

  phoneFrame: {
    width: "420px",
    minHeight: "930px",
    background:
      "linear-gradient(to bottom, #050816, #02040f)",
    borderRadius: "42px",
    padding: "24px",
    color: "white",
    border: "2px solid #111827",
    boxShadow: "0px 0px 50px rgba(0,0,0,0.9)",
    overflowY: "auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "28px",
  },

  title: {
    fontSize: "34px",
    lineHeight: "1",
    fontWeight: "700",
    margin: 0,
  },

  subtitle: {
    color: "#94a3b8",
    marginTop: "10px",
    fontSize: "15px",
  },

  liveContainer: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "#07140f",
    padding: "10px 18px",
    borderRadius: "999px",
    fontWeight: "600",
    border: "1px solid #0f5132",
  },

  liveDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    backgroundColor: "#00ff88",
    boxShadow: "0px 0px 10px #00ff88",
  },

  grid: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  card: {
    background:
      "linear-gradient(to right, #0b1020, #050816)",
    borderRadius: "24px",
    padding: "22px",
    border: "1px solid #1e293b",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.35)",
  },

  cardTitle: {
    color: "#94a3b8",
    marginBottom: "12px",
    fontSize: "18px",
  },

  mainValue: {
    fontSize: "58px",
    margin: 0,
    fontWeight: "700",
  },

  unit: {
    fontSize: "24px",
    color: "#94a3b8",
    marginLeft: "10px",
  },

  section: {
    marginTop: "24px",
    background:
      "linear-gradient(to right, #0b1020, #050816)",
    padding: "22px",
    borderRadius: "24px",
    border: "1px solid #1e293b",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  progressBarBg: {
    width: "100%",
    height: "18px",
    backgroundColor: "#1e293b",
    borderRadius: "999px",
    overflow: "hidden",
    marginTop: "16px",
  },

  progressBar: {
    height: "100%",
    borderRadius: "999px",
    transition: "0.5s",
  },

  chartContainer: {
    background:
      "linear-gradient(to right, #0b1020, #050816)",
    padding: "22px",
    borderRadius: "24px",
    marginTop: "24px",
    border: "1px solid #1e293b",
  },

  chartTitle: {
    marginBottom: "20px",
  },

  recommendationCard: {
    background:
      "linear-gradient(to right, #0b1020, #050816)",
    padding: "22px",
    borderRadius: "24px",
    marginTop: "24px",
    marginBottom: "10px",
    border: "1px solid #1e293b",
  },

  list: {
    lineHeight: "2.2",
    paddingLeft: "20px",
    color: "#d1d5db",
  },

  loadingContainer: {
    backgroundColor: "#000000",
    color: "white",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
  },
};

export default App;