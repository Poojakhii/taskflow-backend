"use client";
import { useState, useEffect } from "react";
import { API_ENDPOINTS } from "../lib/config";

export default function ServerStatus() {
  const [status, setStatus] = useState<"checking" | "online" | "offline">("checking");

  useEffect(() => {
    checkServerStatus();
  }, []);

  const checkServerStatus = async () => {
    try {
      // Create a timeout promise
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), 5000)
      );

      // Race between fetch and timeout
      const fetchPromise = fetch(API_ENDPOINTS.health, {
        method: "GET",
        mode: "cors",
      });

      const res = await Promise.race([fetchPromise, timeoutPromise]) as Response;
      
      if (res.ok) {
        setStatus("online");
        console.log("✅ Backend server is online");
      } else {
        setStatus("offline");
        console.log("❌ Backend server responded with error:", res.status);
      }
    } catch (err) {
      console.error("❌ Server status check failed:", err);
      setStatus("offline");
    }
  };

  if (status === "checking") {
    return (
      <div className="fixed top-4 right-4 bg-yellow-100 border border-yellow-300 text-yellow-800 px-3 py-2 rounded-lg text-sm">
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-yellow-600 mr-2"></div>
          Checking server...
        </div>
      </div>
    );
  }

  if (status === "offline") {
    return (
      <div className="fixed top-4 right-4 bg-red-100 border border-red-300 text-red-800 px-3 py-2 rounded-lg text-sm">
        <div className="flex items-center">
          <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
          Backend server offline
          <button 
            onClick={checkServerStatus}
            className="ml-2 text-red-600 hover:text-red-800 underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed top-4 right-4 bg-green-100 border border-green-300 text-green-800 px-3 py-2 rounded-lg text-sm">
      <div className="flex items-center">
        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
        Backend server online
      </div>
    </div>
  );
}