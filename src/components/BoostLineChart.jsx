import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

// Highcharts modules (side-effect imports for Vite)
import "highcharts/modules/boost";
import "highcharts/modules/accessibility";

import { fetchServerMetrics } from "../store/serverMetricsSlice";

const BoostLineChart = () => {
  const dispatch = useDispatch();

  const { data, status, error } = useSelector((state) => state.serverMetrics);

  // 🔁 Always run hooks first
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchServerMetrics());
    }
  }, [dispatch, status]);

  // ✅ SAFE useMemo (runs every render, returns empty array if no data)
  const temperatureSeries = useMemo(() => {
    if (!data?.data?.temperature) return [];
    return data.data.temperature.map((point) => [
      new Date(point.timestamp).getTime(),
      point.value,
    ]);
  }, [data]);

  const humiditySeries = useMemo(() => {
    if (!data?.data?.humidity) return [];
    return data.data.humidity.map((point) => [
      new Date(point.timestamp).getTime(),
      point.value,
    ]);
  }, [data]);

  // 🔽 UI states AFTER hooks
  if (status === "loading") return <p>Loading server metrics…</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!data) return null;

  const options = {
    chart: {
      zooming: { type: "x" },
    },

    title: {
      text: "Server Temperature & Humidity",
      align: "left",
    },

    subtitle: {
      text: "Boost-enabled large time-series",
      align: "left",
    },

    xAxis: {
      type: "datetime",
    },

    yAxis: [
      { title: { text: "Temperature (°C)" } },
      { title: { text: "Humidity (%)" }, opposite: true },
    ],

    tooltip: {
      shared: true,
      xDateFormat: "%Y-%m-%d %H:%M",
    },

    plotOptions: {
      series: {
        animation: false,
        marker: { enabled: false },
      },
    },

    boost: {
      useGPUTranslations: true,
      usePreallocated: true,
    },

    series: [
      {
        type: "line",
        name: "Temperature",
        data: temperatureSeries,
        yAxis: 0,
        color: "#ff6b6b",
        boostThreshold: 1,
      },
      {
        type: "line",
        name: "Humidity",
        data: humiditySeries,
        yAxis: 1,
        color: "#339af0",
        boostThreshold: 1,
      },
    ],
  };

  return <HighchartsReact highcharts={Highcharts} options={options} />;
};

export default BoostLineChart;
