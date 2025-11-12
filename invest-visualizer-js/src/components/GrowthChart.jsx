import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function GrowthChart({ labels, totals, contributions }) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Total Value',
        data: totals,
        borderWidth: 2,
        tension: 0.2,
        pointRadius: 0,
      },
      {
        label: 'Total Contributions',
        data: contributions,
        borderWidth: 2,
        borderDash: [6, 6],
        tension: 0.2,
        pointRadius: 0,
      },
    ],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: { intersect: false, mode: 'index' },
    },
    interaction: { intersect: false, mode: 'nearest' },
    scales: {
      y: { ticks: { callback: (v) => `$${Number(v).toLocaleString()}` } },
      x: { ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 12 } },
    },
  };
  return <div style={{ height: 420 }}><Line data={data} options={options} /></div>;
}
