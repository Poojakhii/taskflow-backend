// API Configuration
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const API_ENDPOINTS = {
  health: `${API_URL}/`,
  register: `${API_URL}/api/auth/register`,
  login: `${API_URL}/api/auth/login`,
  profile: `${API_URL}/api/profile`,
  tasks: `${API_URL}/api/tasks`,
  adminDashboard: `${API_URL}/api/admin/dashboard`,
};