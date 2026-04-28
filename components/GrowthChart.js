"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend
);

export default function GrowthChart({ data }) {
  const labels = data.map((d) => d.date);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Tinggi (cm)",
        data: data.map((d) => d.height),
        borderColor: "#34D399",
        backgroundColor: "rgba(52, 211, 153, 0.18)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#10B981",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
      {
        label: "Berat (kg)",
        data: data.map((d) => d.weight),
        borderColor: "#FB923C",
        backgroundColor: "rgba(251, 146, 60, 0.12)",
        fill: false,
        tension: 0.4,
        borderDash: [5, 5],
        pointBackgroundColor: "#F97316",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          font: { family: "Poppins", size: 12, weight: "600" },
          color: "#374151",
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: "#111827",
        padding: 12,
        cornerRadius: 12,
        titleFont: { family: "Poppins", weight: "700" },
        bodyFont: { family: "Poppins" },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#6B7280", font: { family: "Poppins" } },
      },
      y: {
        grid: { color: "#F3F4F6" },
        ticks: { color: "#6B7280", font: { family: "Poppins" } },
      },
    },
  };

  return (
    <div className="h-64 w-full sm:h-72">
      <Line data={chartData} options={options} />
    </div>
  );
}
