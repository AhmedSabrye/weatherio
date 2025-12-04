import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useMemo, useState } from "react";
import type { ForecastDay, HourForecast } from "../types/allTypes";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

type MetricKey = keyof Pick<HourForecast, "temp_c" | "humidity" | "wind_kph">;

const METRIC_OPTIONS: Record<MetricKey, { label: string; color: string; background: string; suffix: string; tension: number }> = {
  temp_c: {
    label: "Temperature",
    color: "rgb(16, 185, 129)",
    background: "rgba(16, 185, 129, 0.15)",
    suffix: "°C",
    tension: 0.3,
  },
  humidity: {
    label: "Humidity",
    color: "rgb(59, 130, 246)",
    background: "rgba(59, 130, 246, 0.12)",
    suffix: "%",
    tension: 0.25,
  },
  wind_kph: {
    label: "Wind Speed",
    color: "rgb(248, 113, 113)",
    background: "rgba(248, 113, 113, 0.15)",
    suffix: " km/h",
    tension: 0.2,
  },
};

const DAY_COLORS = [
  { label: "Today", color: "rgb(14, 165, 233)", background: "rgba(14, 165, 233, 0.1)", borderDash: undefined },
  { label: "Tomorrow", color: "rgb(234, 179, 8)", background: "rgba(234, 179, 8, 0.1)", borderDash: [6, 6] as [number, number] },
  { label: "Day After", color: "rgb(148, 163, 184)", background: "rgba(148, 163, 184, 0.12)", borderDash: [12, 8] as [number, number] },
];

type RangeOption = "single" | "three";

interface WeatherChartProps {
  ChartData: ForecastDay[];
  selectedDay: number;
}

export default function WeatherChart({ ChartData, selectedDay }: WeatherChartProps) {
  const [metric, setMetric] = useState<MetricKey>("temp_c");
  const [range, setRange] = useState<RangeOption>("single");

  const activeDayIndex = Math.min(Math.max(selectedDay, 0), Math.max(ChartData.length - 1, 0));
  const labels = useMemo(() => formatHours(ChartData?.[activeDayIndex]?.hour ?? []), [ChartData, activeDayIndex]);

  const datasets = useMemo(() => {
    if (!ChartData?.length) return [];

    const metricConfig = METRIC_OPTIONS[metric];
    const daysToDisplay = range === "single" ? [activeDayIndex] : [0, 1, 2];

    return daysToDisplay
      .filter((dayIndex) => ChartData[dayIndex])
      .map((dayIndex, displayIndex) => buildDataset(ChartData[dayIndex], metric, metricConfig, displayIndex));
  }, [ChartData, activeDayIndex, metric, range]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index" as const, intersect: false },
      plugins: {
        legend: { position: "top" as const },
        title: {
          display: true,
          text: `${METRIC_OPTIONS[metric].label} (${range === "single" ? "Selected Day" : "Next 3 Days"})`,
          font: { size: 16 },
        },
        tooltip: {
          callbacks: {
            label(context: any) {
              const value = typeof context.parsed.y === "number" ? context.parsed.y.toFixed(1) : context.parsed.y;
              return `${context.dataset.label}: ${value}${METRIC_OPTIONS[metric].suffix}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#4b5563" },
        },
        y: {
          ticks: { color: "#4b5563" },
          grid: { color: "rgba(209, 213, 219, 0.4)" },
        },
      },
    }),
    [metric, range]
  );

  if (!ChartData?.length) {
    return (
      <div className="max-w-5xl mx-auto mb-10 rounded-2xl border border-gray-200 bg-white/70 p-6 text-center text-gray-700">
        No forecast data available for charting.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mb-24 rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h3 className="text-xl font-semibold text-gray-900">Trends overview</h3>
        <div className="flex flex-wrap gap-3">
          <ToggleGroup
            label="Metric"
            value={metric}
            onChange={(value) => setMetric(value as MetricKey)}
            options={Object.entries(METRIC_OPTIONS).map(([key, config]) => ({
              label: config.label,
              value: key,
            }))}
          />
          <ToggleGroup
            label="Range"
            value={range}
            onChange={(value) => setRange(value as RangeOption)}
            options={[
              { label: "Selected day", value: "single" },
              { label: "Next 3 days", value: "three" },
            ]}
          />
        </div>
      </div>

      <div className="mt-6 h-[420px] w-full">
        <Line options={options} data={{ labels, datasets }} />
      </div>
    </div>
  );
}

function buildDataset(
  day: ForecastDay,
  metric: MetricKey,
  metricConfig: (typeof METRIC_OPTIONS)[MetricKey],
  displayIndex: number
) {
  const palette = DAY_COLORS[displayIndex] ?? DAY_COLORS[0];
  const label = displayIndex === 0 && metric === "temp_c" ? "Today" : palette.label;

  return {
    label,
    data: day.hour.map((hour) => hour[metric]),
    borderColor: palette.color ?? metricConfig.color,
    backgroundColor: metricConfig.background,
    borderDash: palette.borderDash,
    fill: true,
    tension: metricConfig.tension,
    pointRadius: 2,
    pointHoverRadius: 6,
  };
}

function formatHours(hours: HourForecast[]) {
  if (!hours.length) return [];

  return hours.map((hour) => {
    const date = new Date(hour.time);
    const hourValue = date.getHours();
    const hour12 = hourValue % 12 || 12;
    const ampm = hourValue >= 12 ? "PM" : "AM";
    return `${hour12} ${ampm}`;
  });
}

interface ToggleOption {
  label: string;
  value: string;
}

interface ToggleGroupProps {
  label: string;
  value: string;
  options: ToggleOption[];
  onChange: (value: string) => void;
}

function ToggleGroup({ label, value, options, onChange }: ToggleGroupProps) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700">
      <span className="font-medium text-gray-800">{label}</span>
      <div className="flex overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`px-3 py-1 text-sm font-semibold transition-colors ${
              option.value === value
                ? "bg-emerald-500 text-white"
                : "text-emerald-700 hover:bg-emerald-50"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
