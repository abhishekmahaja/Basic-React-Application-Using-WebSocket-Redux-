import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { fetchSales } from "../store/salesSlice";

const SalesChart = () => {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.sales);

  // Initial HTTP fetch
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchSales());
    }
  }, [dispatch, status]);

  if (status === "loading") return <p>Loading sales data...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!data) return null;

  const months = Object.keys(data.data);
  const values = Object.values(data.data);

  const options = {
    chart: {
      animation: true,
    },

    title: {
      text: "Monthly Sales",
    },

    subtitle: {
      text: "Sales records (API + WebSocket)",
    },

    xAxis: {
      categories: months,
    },

    yAxis: {
      title: {
        text: "Revenue",
      },
    },

    series: [
      {
        name: "Sales",
        data: values,
        animation: {
          duration: 800,
          easing: "easeOutCubic",
        },
      },
    ],
  };

  return (
    <HighchartsReact
      highcharts={Highcharts}
      options={options}
      immutable={true} // 🔥 REQUIRED for animation
    />
  );
};

export default SalesChart;
