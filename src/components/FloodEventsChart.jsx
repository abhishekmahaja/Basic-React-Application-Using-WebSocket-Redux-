import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFloodEvents } from "../store/floodEventsSlice";

const FloodEventsChart = () => {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.floodEvents);

  // 1️⃣ Fetch data once
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchFloodEvents());
    }
  }, [dispatch, status]);

  // 2️⃣ Map API → Highcharts format (SAFE & MEMOIZED)
  const seriesData = useMemo(() => {
    if (!data?.data) return [];

    return data.data.map((item) => [
      new Date(item.start).getTime(),
      item.count,
    ]);
  }, [data]);

  // 3️⃣ Handle UI states AFTER hooks
  if (status === "loading") return <p>Loading flood events…</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  const options = {
    title: {
      text: "Flood Events Over Time",
    },

    subtitle: {
      text: "Event count per occurrence",
    },

    xAxis: {
      type: "datetime",
    },

    yAxis: {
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
        type: "line",
        name: "Flood Events",
        data: seriesData,
        lineWidth: 3,
      },
    ],
  };

  return <HighchartsReact highcharts={Highcharts} options={options} />;
};

export default FloodEventsChart;
