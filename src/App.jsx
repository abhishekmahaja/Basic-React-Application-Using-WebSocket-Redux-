import "./App.css";
import SalesChart from "./components/SalesChart";
import AnalyticsChart from "./components/AnalyticsChart";
import BoostLineChart from "./components/BoostLineChart";
import FloodEventsChart from "./components/FloodEventsChart";
import { connectSalesSocket } from "./services/salesSocket";
import { useEffect } from "react"; // ✅ REQUIRED
import { useDispatch } from "react-redux"; // ✅ REQUIRED

function App() {
  const dispatch = useDispatch();

  // 🔌 Start WebSocket ONCE when app loads
  useEffect(() => {
    connectSalesSocket(dispatch);
  }, [dispatch]);
  return (
    <div className="app">
      <header className="header">
        <h1>Analytics Dashboard</h1>
        <p>Sales, usage analytics & weather insights</p>
      </header>

      <div className="grid">
        <div className="card card-medium">
          <h2>Sales Overview</h2>
          <SalesChart />
        </div>

        <div className="card card-medium">
          <h2>User Analytics</h2>
          <AnalyticsChart />
        </div>

        <div className="card card-medium">
          <h2>High-Volume Time Series</h2>
          <BoostLineChart />
        </div>

        <div className="card card-medium">
          <h2>Weather Forecast</h2>
          <FloodEventsChart />
        </div>
      </div>
    </div>
  );
}

export default App;
