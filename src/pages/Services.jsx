import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext"; // adjust path as needed

const services = [
  { name: "Low Latency Mode", description: "Ensures minimal delay for gaming, trading, or robotics apps." },
  { name: "Reserved Bandwidth", description: "Guarantees a fixed portion of bandwidth at all times." },
  { name: "Streaming Priority Mode", description: "Optimizes your video/audio streaming quality." },
  { name: "Edge Compute Access", description: "Run your apps closer to the network edge for ultra-fast response." },
  { name: "Enhanced Security", description: "Protects your data with advanced network-level security features." },
  { name: "IoT Device Optimization", description: "Optimizes connectivity for large-scale IoT deployments." },
  { name: "AR/VR Performance Mode", description: "Boosts performance for immersive augmented or virtual reality." },
  { name: "High-Speed Mobility Mode", description: "Maintains stable high-speed connectivity while moving at high speeds." }
];

export default function Services() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleActivate = (serviceName) => {
    alert(`${serviceName} activated!`);
  };

  return (
    <div
      className="min-h-screen px-6 py-4"
      style={{
        backgroundColor: "var(--bg-color)",
        color: "var(--text-color)"
      }}
    >
      {/* Header with toggle */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Available 5G Services</h1>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded shadow"
          style={{
            backgroundColor: theme === "dark" ? "#f1f1f1" : "#222",
            color: theme === "dark" ? "#000" : "#fff"
          }}
        >
          {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Service cards */}
      <div className="grid gap-4">
        {services.map((service) => (
          <div
            key={service.name}
            className="p-4 rounded-lg shadow flex flex-col gap-3"
            style={{
              backgroundColor: theme === "dark" ? "#1b263b" : "#f9f9f9"
            }}
          >
            <h2 className="text-lg font-semibold">{service.name}</h2>
            <p className="text-sm">{service.description}</p>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Hours"
                className="flex-1 p-2 border rounded text-sm"
                style={{
                  borderColor: theme === "dark" ? "#ccc" : "#555",
                  backgroundColor: theme === "dark" ? "#e0e1dd" : "#fff",
                  color: "#000"
                }}
              />
              <button
                onClick={() => handleActivate(service.name)}
                className="px-4 py-2 rounded text-sm font-medium"
                style={{
                  backgroundColor: "#9acd32",
                  color: "#000"
                }}
              >
                Activate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}










