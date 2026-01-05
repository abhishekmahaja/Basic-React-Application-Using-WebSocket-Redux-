import { io } from "socket.io-client";
import { updateSalesLive, setSocketStatus } from "../store/salesSlice";

let socket = null;

export const connectSalesSocket = (dispatch) => {
  if (socket) return; // prevent duplicate connections

  socket = io("ws://103.204.95.215:7001", {
    transports: ["websocket"],
  });

  socket.on("connect", () => {
    console.log("🟢 Socket connected:", socket.id);
    dispatch(setSocketStatus("connected"));

    // If backend requires subscription, it goes here:
    // socket.emit("subscribe_sales");
  });

  // 🔍 Debug all incoming events
  socket.onAny((event, data) => {
    console.log("📡 Socket event:", event, data);
  });

  // ✅ Actual live sales update event
  socket.on("sales_update", (message) => {
    // Expected: { month: "Dec", value: 15200 }
    if (message?.month && message?.value !== undefined) {
      dispatch(updateSalesLive(message));
    }
  });

  socket.on("disconnect", () => {
    console.log("🔴 Socket disconnected");
    dispatch(setSocketStatus("disconnected"));
  });

  socket.on("connect_error", (err) => {
    console.error("Socket error:", err);
    dispatch(setSocketStatus("error"));
  });
};

export const disconnectSalesSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
