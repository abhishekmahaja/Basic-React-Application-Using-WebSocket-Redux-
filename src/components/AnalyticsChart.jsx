import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { fetchFloodEvents } from "../store/floodSlice";

const AnalyticsChart = () => {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.flood);

  // Fetch API once
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchFloodEvents());
    }
  }, [dispatch, status]);

  // UI states
  if (status === "loading") return <p>Loading analytics…</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!data) return null;

  // 🔥 Transform API → Highcharts format
  const seriesData = data.data.map((item) => [
    new Date(item.start).getTime(), // datetime X
    item.count, // Y value
  ]);

  const options = {
    chart: {
      type: "column",
    },

    title: {
      text: "Flood Events Over Time",
    },

    subtitle: {
      text: "Event count by start time",
    },

    xAxis: {
      type: "datetime",
      title: {
        text: "Time",
      },
    },

    yAxis: {
      min: 0,
      title: {
        text: "Flood Event Count",
      },
      allowDecimals: false,
    },

    tooltip: {
      xDateFormat: "%Y-%m-%d %H:%M",
      pointFormat: "<b>{point.y}</b> events",
    },

    legend: {
      enabled: false,
    },

    series: [
      {
        name: "Flood Events",
        data: seriesData,
        colorByPoint: true,
      },
    ],
  };

  return <HighchartsReact highcharts={Highcharts} options={options} />;
};

export default AnalyticsChart;
