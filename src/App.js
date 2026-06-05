import React, { useState } from "react";

export default function App() {
  const [time, setTime] = useState("07:30");

  const [rides, setRides] = useState([
    {
      name: "王同學",
      time: "07:40",
      seats: 2,
    },
    {
      name: "李同學",
      time: "08:00",
      seats: 1,
    },
  ]);

  const [newRide, setNewRide] = useState({
    name: "",
    time: "",
    seats: "",
  });

  const hour = parseInt(time.split(":")[0]);

  const trafficData =
    hour >= 7 && hour <= 8
      ? [
          {
            type: "🚌 5673",
            wait: "3分鐘",
            duration: "35分鐘",
            crowd: "擁擠",
            color: "#22c55e",
          },
          {
            type: "🚌 5608",
            wait: "6分鐘",
            duration: "45分鐘",
            crowd: "非常擁擠",
            color: "#ef4444",
          },
          {
            type: "🚆 火車",
            wait: "45分鐘",
            duration: "60分鐘",
            crowd: "普通",
            color: "#64748b",
          },
          {
            type: "🚗 共乘",
            wait: "立即出發",
            duration: "30分鐘",
            crowd: "舒適",
            color: "#3b82f6",
          },
        ]
      : [
          {
            type: "🚆 火車",
            wait: "5分鐘",
            duration: "40分鐘",
            crowd: "少",
            color: "#22c55e",
          },
          {
            type: "🚌 5673",
            wait: "8分鐘",
            duration: "45分鐘",
            crowd: "普通",
            color: "#eab308",
          },
          {
            type: "🚌 5608",
            wait: "10分鐘",
            duration: "50分鐘",
            crowd: "普通",
            color: "#eab308",
          },
          {
            type: "🚗 共乘",
            wait: "立即出發",
            duration: "35分鐘",
            crowd: "舒適",
            color: "#3b82f6",
          },
        ];

  const best = trafficData[0];

  const joinRide = (index) => {
    const updated = [...rides];

    if (updated[index].seats > 0) {
      updated[index].seats -= 1;
      setRides(updated);
    }
  };

  const addRide = () => {
    if (
      newRide.name &&
      newRide.time &&
      newRide.seats
    ) {
      setRides([
        ...rides,
        {
          name: newRide.name,
          time: newRide.time,
          seats: parseInt(newRide.seats),
        },
      ]);

      setNewRide({
        name: "",
        time: "",
        seats: "",
      });
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
      }}
    >
      {/* Navbar */}
      <div
        style={{
          backgroundColor: "#111827",
          padding: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ color: "#38bdf8" }}>
          Transit+
        </h1>

        <div style={{ display: "flex", gap: "20px" }}>
          <span>首頁</span>
          <span>即時交通</span>
          <span>共乘</span>
        </div>
      </div>

      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "30px",
        }}
      >
        {/* Search Box */}
        <div
          style={{
            backgroundColor: "#1e293b",
            borderRadius: "20px",
            padding: "25px",
          }}
        >
          <h2>智慧通勤分析</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(200px,1fr))",
              gap: "15px",
              marginTop: "20px",
            }}
          >
            <input
              defaultValue="竹東"
              style={inputStyle}
            />

            <input
              defaultValue="新竹"
              style={inputStyle}
            />

            <input
              type="time"
              value={time}
              onChange={(e) =>
                setTime(e.target.value)
              }
              style={inputStyle}
            />
          </div>
        </div>

        {/* Traffic Cards */}
        <div
          style={{
            marginTop: "30px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
          }}
        >
          {trafficData.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#1e293b",
                borderRadius: "20px",
                padding: "20px",
                borderTop: `5px solid ${item.color}`,
              }}
            >
              <h2>{item.type}</h2>

              <p style={{ marginTop: "15px" }}>
                ⏱️ 到站：{item.wait}
              </p>

              <p>
                🚀 車程：
                {item.duration}
              </p>

              <p>
                📊 擁擠度：
                {item.crowd}
              </p>

              {index === 0 && (
                <div
                  style={{
                    marginTop: "15px",
                    backgroundColor:
                      "rgba(34,197,94,0.2)",
                    padding: "10px",
                    borderRadius: "10px",
                    color: "#4ade80",
                  }}
                >
                  AI 推薦
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Suggestion */}
        <div
          style={{
            backgroundColor: "#1e293b",
            borderRadius: "20px",
            padding: "25px",
            marginTop: "30px",
          }}
        >
          <h2>🧠 AI智慧建議</h2>

          <p style={{ marginTop: "15px" }}>
            目前最佳方案為：
            {best.type}
          </p>

          <p style={{ marginTop: "10px" }}>
            系統分析目前交通狀況後，
            建議選擇此路線以節省時間。
          </p>
        </div>

        {/* Carpool */}
        <div
          style={{
            backgroundColor: "#1e293b",
            borderRadius: "20px",
            padding: "25px",
            marginTop: "30px",
          }}
        >
          <h2>🚗 共乘專區</h2>

          {rides.map((ride, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#334155",
                padding: "15px",
                borderRadius: "15px",
                marginTop: "15px",
              }}
            >
              <h3>{ride.name}</h3>

              <p>
                🕐 出發時間：
                {ride.time}
              </p>

              <p>
                💺 剩餘座位：
                {ride.seats}
              </p>

              <button
                onClick={() =>
                  joinRide(index)
                }
                style={greenButton}
              >
                加入共乘
              </button>
            </div>
          ))}
        </div>

        {/* Add Ride */}
        <div
          style={{
            backgroundColor: "#1e293b",
            borderRadius: "20px",
            padding: "25px",
            marginTop: "30px",
          }}
        >
          <h2>➕ 新增共乘</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(200px,1fr))",
              gap: "15px",
              marginTop: "20px",
            }}
          >
            <input
              placeholder="姓名"
              value={newRide.name}
              onChange={(e) =>
                setNewRide({
                  ...newRide,
                  name: e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="time"
              value={newRide.time}
              onChange={(e) =>
                setNewRide({
                  ...newRide,
                  time: e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="number"
              placeholder="座位數"
              value={newRide.seats}
              onChange={(e) =>
                setNewRide({
                  ...newRide,
                  seats: e.target.value,
                })
              }
              style={inputStyle}
            />
          </div>

          <button
            onClick={addRide}
            style={{
              ...greenButton,
              marginTop: "20px",
            }}
          >
            新增共乘
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "15px",
  borderRadius: "12px",
  border: "none",
  backgroundColor: "#334155",
  color: "white",
};

const greenButton = {
  marginTop: "10px",
  padding: "10px 15px",
  border: "none",
  borderRadius: "10px",
  backgroundColor: "#22c55e",
  color: "white",
  cursor: "pointer",
};
