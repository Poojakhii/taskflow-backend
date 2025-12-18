"use client";
import { useState } from "react";

export default function TestPage() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setResult("Testing...");
    
    try {
      console.log("🔍 Testing connection to backend...");
      
      const res = await fetch("http://localhost:5000/", {
        method: "GET",
        mode: "cors",
      });
      
      console.log("📡 Response status:", res.status);
      console.log("📡 Response headers:", [...res.headers.entries()]);
      
      const data = await res.json();
      console.log("📡 Response data:", data);
      
      setResult(`✅ SUCCESS!\nStatus: ${res.status}\nMessage: ${data.message}`);
    } catch (err) {
      console.error("❌ Connection failed:", err);
      setResult(`❌ FAILED!\nError: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testRegistration = async () => {
    setLoading(true);
    setResult("Testing registration...");
    
    try {
      const testEmail = `test${Date.now()}@example.com`;
      const testPassword = "password123";
      
      console.log("🔍 Testing registration with:", { email: testEmail, password: "***" });
      
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        mode: "cors",
        body: JSON.stringify({ email: testEmail, password: testPassword }),
      });
      
      console.log("📡 Registration response status:", res.status);
      const data = await res.json();
      console.log("📡 Registration response data:", data);
      
      if (res.ok) {
        setResult(`✅ REGISTRATION SUCCESS!\nStatus: ${res.status}\nMessage: ${data.message}\nUser ID: ${data.userId}`);
      } else {
        setResult(`❌ REGISTRATION FAILED!\nStatus: ${res.status}\nMessage: ${data.message}`);
      }
    } catch (err) {
      console.error("❌ Registration failed:", err);
      setResult(`❌ REGISTRATION ERROR!\nError: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Backend Connection Test</h1>
        
        <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
          <h2 className="text-xl font-semibold mb-4">Connection Tests</h2>
          
          <div className="space-y-4">
            <button
              onClick={testConnection}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg mr-4"
            >
              {loading ? "Testing..." : "Test Basic Connection"}
            </button>
            
            <button
              onClick={testRegistration}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-4 py-2 rounded-lg"
            >
              {loading ? "Testing..." : "Test Registration API"}
            </button>
          </div>
        </div>

        {result && (
          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap">
            {result}
          </div>
        )}

        <div className="mt-8 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
          <h3 className="font-semibold text-yellow-800 mb-2">Instructions:</h3>
          <ol className="text-yellow-700 text-sm space-y-1">
            <li>1. Make sure backend is running: <code>node src/server.js</code></li>
            <li>2. Check browser console (F12) for detailed logs</li>
            <li>3. Test basic connection first, then registration</li>
            <li>4. If tests pass, the main app should work</li>
          </ol>
        </div>
      </div>
    </div>
  );
}