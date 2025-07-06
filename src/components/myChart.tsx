import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { ForecastDay, HourForecast } from "../types/allTypes";
import { useState } from "react";
import ConditionButton, { HowManyDaysDisplayed } from "./ui/CustomButton";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const conds = ["temp_c", "humidity", "wind_kph"];
const days = [
  {
    label: "Today",
    color: "rgb(255, 99, 132)",
    bg: "rgba(255, 99, 132, 0.5)",
  },
  {
    label: "Tomorow",
    color: "rgb(255, 129, 34)",
    bg: "rgba(255, 129, 34, 0.5)",
    dash: [5, 5],
  },
  {
    label: "Day after tomorrow",
    color: "rgb(10, 10, 10)",
    bg: "rgba(10, 10, 10, 0.5)",
    dash: [10, 10],
  },
];
export default function MyChart({
  ChartData,
  selectedDay,
}: {
  ChartData: ForecastDay[];
  selectedDay: number;
}) {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Temperature",
      },
    },
  };

  const labels = ChartData?.[selectedDay]?.hour.map((hour) => {
    const displayHour = new Date(hour.time).getHours();
    const hour12 = displayHour % 12 || 12;
    const ampm = displayHour >= 12 ? "PM" : "AM";
    return `${hour12} ${ampm}`;
  });
  const [displayedCondition, setDisplayedCondition] = useState(2);
  const [howManyDays, setHowManyDays] = useState(1);

  const datasets =
    getSelectedData(howManyDays, displayedCondition, ChartData, selectedDay) ||
    [];

  const data = {
    labels,
    datasets,
  };

  return (
    <div>
      <ConditionButton
        displayedData={displayedCondition}
        setDisplayedData={setDisplayedCondition}
      />
      <HowManyDaysDisplayed
        howManyDays={howManyDays}
        setHowManyDays={setHowManyDays}
      />

      <Line options={options} data={data} />
    </div>
  );
}

function getSelectedData(
  howManyDays: number,
  displayedCondition: number,
  ChartData: ForecastDay[],
  selectedDay: number
) {
  if (howManyDays === 1) {
    const c = conds[displayedCondition];
    return [
      {
        label: c.slice(0, 1).toUpperCase() + c.slice(1),
        data: ChartData?.[selectedDay]?.hour.map(
          (h) => h[c as keyof HourForecast]
        ),
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ];
  } else if (howManyDays === 3) {
    const c = conds[displayedCondition];
    return [0, 1, 2].map((i) => ({
      label: days[i].label,
      data: ChartData?.[i]?.hour.map((h) => h[c as keyof HourForecast]),
      borderColor: days[i].color,
      backgroundColor: days[i].bg,
      ...(days[i].dash && { borderDash: days[i].dash }),
    }));
  }
}
