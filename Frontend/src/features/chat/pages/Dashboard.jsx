import React from "react";
import { useSelector } from "react-redux";
import { useChat } from "../hooks/useChat";
import { useEffect } from "react";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const chat = useChat();

  useEffect(() => {
    chat.socketInitializationConnection();
  }, []);

  return <div>Dashboard</div>;
};

export default Dashboard;
