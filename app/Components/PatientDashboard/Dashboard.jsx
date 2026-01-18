"use client";
import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  User,
  Bed,
  Pill,
  Activity,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  MapPin,
  Stethoscope,
  Heart,
  Plus,
  Eye,
  Edit,
  AlertCircle,
  CheckCircle,
  XCircle,
  FileText,
  Phone,
  Mail,
  CalendarDays,
  History,
  Briefcase,
  Award,
  Filter,
  Search,
  MoreVertical,
  BookOpen,
  Users,
  Store,
  Bot,
  X,
} from "lucide-react";
import SettingsModal from "./SettingsModal";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Helper function to get JWT from cookies
const getJWTFromCookies = () => {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie.split(";");
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split("=");
    if (["jwt", "token", "authToken"].includes(name)) {
      return value;
    }
  }
  return null;
};

// Helper function to create auth headers
const createAuthHeaders = () => {
  const token = getJWTFromCookies();
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `jwt ${token}` }),
  };
};

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    scheduledTime: "",
    notes: "",
  });
  const [actionLoading, setActionLoading] = useState(false);
  const [availableBeds, setAvailableBeds] = useState([]);
  const [showBedRequestModal, setShowBedRequestModal] = useState(false);
  const [selectedBed, setSelectedBed] = useState(null);
  const [bedRequestForm, setBedRequestForm] = useState({
    notes: "",
  });
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    sessionStorage.removeItem("userToken");
    // Clear cookies
    document.cookie = "jwt=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie =
      "authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/";
  };

  const handleNavigate = (destination) => {
    setShowSettingsModal(false);

    switch (destination) {
      case "dashboard":
        // Already on dashboard, just close modal
        break;
      case "medicine-store":
        window.location.href = "/medicine";
        break;
      case "medicine-ai":
        window.location.href = "/medicine-ai";
        break;
      case "logout":
        handleLogout();
        break;
      default:
        break;
    }
  };

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "http://localhost:8080/api/patient/dashboard",
        {
          method: "GET",
          headers: createAuthHeaders(),
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch dashboard data: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle appointment actions
  const handleEditAppointment = (appointment) => {
    setEditingAppointment(appointment);
    setEditForm({
      scheduledTime: new Date(appointment.scheduledTime)
        .toISOString()
        .slice(0, 16),
      notes: appointment.notes || "",
    });
    setShowEditModal(true);
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    try {
      setActionLoading(true);
      const response = await fetch(
        `http://localhost:8080/api/patient/appointment/${appointmentId}`,
        {
          method: "PUT",
          headers: createAuthHeaders(),
          credentials: "include",
          body: JSON.stringify({ status: "cancelled" }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        await fetchDashboardData();
        alert("Appointment cancelled successfully!");
      } else {
        throw new Error(data.message || "Failed to cancel appointment");
      }
    } catch (error) {
      console.error("Error cancelling appointment:", error);
      alert(`Error cancelling appointment: ${error.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateAppointment = async () => {
    if (!editingAppointment) return;

    try {
      setActionLoading(true);
      const response = await fetch(
        `http://localhost:8080/api/patient/appointment/${editingAppointment._id}`,
        {
          method: "PUT",
          headers: createAuthHeaders(),
          credentials: "include",
          body: JSON.stringify({
            scheduledTime: editForm.scheduledTime,
            notes: editForm.notes,
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchDashboardData();
        setShowEditModal(false);
        setEditingAppointment(null);
        setEditForm({ scheduledTime: "", notes: "" });
        alert("Appointment updated successfully!");
      } else {
        throw new Error(data.message || "Failed to update appointment");
      }
    } catch (error) {
      console.error("Error updating appointment:", error);
      alert(`Error updating appointment: ${error.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  // Fetch available beds
  const fetchAvailableBeds = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/patient/beds", {
        method: "GET",
        headers: createAuthHeaders(),
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        setAvailableBeds(data.beds || []);
      } else {
        console.error("Failed to fetch available beds");
      }
    } catch (error) {
      console.error("Error fetching available beds:", error);
    }
  };

  // Handle bed request
  const handleBedRequest = (bed) => {
    setSelectedBed(bed);
    setBedRequestForm({ notes: "" });
    setShowBedRequestModal(true);
  };

  const handleSubmitBedRequest = async () => {
    if (!selectedBed) return;

    try {
      setActionLoading(true);
      const response = await fetch("http://localhost:8080/api/patient/beds", {
        method: "POST",
        headers: createAuthHeaders(),
        credentials: "include",
        body: JSON.stringify({
          bedId: selectedBed._id,
          notes: bedRequestForm.notes,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchDashboardData();
        await fetchAvailableBeds();
        setShowBedRequestModal(false);
        setSelectedBed(null);
        setBedRequestForm({ notes: "" });
        alert("Bed request submitted successfully!");
      } else {
        throw new Error(data.message || "Failed to submit bed request");
      }
    } catch (error) {
      console.error("Error submitting bed request:", error);
      alert(`Error submitting bed request: ${error.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchAvailableBeds();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "scheduled":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      case "admitted":
      case "occupied":
        return "bg-green-100 text-green-800 border-green-200";
      case "available":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "requested":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "discharged":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "scheduled":
        return <Clock className="w-4 h-4" />;
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "cancelled":
        return <XCircle className="w-4 h-4" />;
      case "admitted":
      case "occupied":
        return <CheckCircle className="w-4 h-4" />;
      case "available":
        return <CheckCircle className="w-4 h-4" />;
      case "requested":
        return <Clock className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "discharged":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 text-lg">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-red-800 font-medium text-lg mb-2">
              Error Loading Dashboard
            </h3>
            <p className="text-red-700 text-sm mb-4">{error}</p>
            <button
              onClick={fetchDashboardData}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const {
    patient,
    upcomingAppointments,
    pastAppointments,
    medicineRequests,
    bedHistory,
  } = dashboardData || {};

  // Filter only scheduled appointments as upcoming
  const scheduledUpcomingAppointments =
    upcomingAppointments?.filter(
      (appointment) => appointment.status === "scheduled"
    ) || [];

  // Filter appointments based on search and status
  const filterAppointments = (appointments) => {
    return appointments?.filter((appointment) => {
      const matchesSearch = appointment.notes
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || appointment.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  };

  const allAppointments = [
    ...(upcomingAppointments || []),
    ...(pastAppointments || []),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Welcome back, {patient?.firstName} {patient?.lastName}
                </h1>
                <p className="text-gray-600">Patient ID: {patient?.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowSettingsModal(true)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                {/* <Bell className="w-5 h-5" /> */}
              </button>
              <button
                onClick={() => setShowSettingsModal(true)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              {
                id: "overview",
                label: "Overview",
                icon: Activity,
              },
              {
                id: "appointments",
                label: "Appointments",
                icon: Calendar,
              },
              {
                id: "beds",
                label: "Bed History",
                icon: Bed,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Upcoming Appointments
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {scheduledUpcomingAppointments.length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Past Appointments
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {pastAppointments?.length || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Bed className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Bed History
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {bedHistory?.length || 0}
                    </p>
                  </div>
                </div>
              </div>

              {/* <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Pill className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Medicine Requests
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {medicineRequests?.length || 0}
                    </p>
                  </div>
                </div>
              </div> */}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {scheduledUpcomingAppointments
                  .slice(0, 3)
                  .map((appointment, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          Upcoming Appointment
                        </p>
                        <p className="text-sm text-gray-600">
                          {formatDateTime(appointment.scheduledTime)}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                          appointment.status
                        )}`}
                      >
                        {appointment.status}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "appointments" && (
          <div className="space-y-6">
            {/* Header with Search and Filter */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Your Appointments
                </h2>
                <button
                  onClick={() => (window.location.href = "/appointment")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Book New Appointment
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search appointments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Appointments List */}
              <div className="space-y-4">
                {filterAppointments(allAppointments)?.length > 0 ? (
                  filterAppointments(allAppointments).map(
                    (appointment, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Stethoscope className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">
                                {appointment.doctorId?.firstName &&
                                appointment.doctorId?.lastName
                                  ? `Dr. ${appointment.doctorId.firstName} ${appointment.doctorId.lastName}`
                                  : appointment.doctorId?.name
                                  ? `Dr. ${appointment.doctorId.name}`
                                  : "Doctor"}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {formatDateTime(appointment.scheduledTime)}
                              </p>
                              {appointment.notes && (
                                <p className="text-sm text-gray-500 mt-1">
                                  {appointment.notes}
                                </p>
                              )}
                              {appointment.prescription?.medicines?.length >
                                0 && (
                                <div className="mt-2">
                                  <p className="text-xs text-gray-500 font-medium">
                                    Prescribed Medicines:
                                  </p>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {appointment.prescription.medicines
                                      .slice(0, 3)
                                      .map((medicine, idx) => (
                                        <span
                                          key={idx}
                                          className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                                        >
                                          {medicine.name}
                                        </span>
                                      ))}
                                    {appointment.prescription.medicines.length >
                                      3 && (
                                      <span className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded">
                                        +
                                        {appointment.prescription.medicines
                                          .length - 3}{" "}
                                        more
                                      </span>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusColor(
                                appointment.status
                              )}`}
                            >
                              {getStatusIcon(appointment.status)}
                              {appointment.status}
                            </span>

                            {/* Only show action buttons for scheduled appointments */}
                            {appointment.status === "scheduled" && (
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() =>
                                    handleEditAppointment(appointment)
                                  }
                                  disabled={actionLoading}
                                  className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors duration-200 cursor-pointer disabled:opacity-50"
                                  title="Edit Appointment"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>

                                <button
                                  onClick={() =>
                                    handleCancelAppointment(appointment._id)
                                  }
                                  disabled={actionLoading}
                                  className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200 cursor-pointer disabled:opacity-50"
                                  title="Cancel Appointment"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  )
                ) : (
                  <div className="text-center py-12">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No appointments found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming vs Past Appointments */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upcoming Appointments */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Upcoming Appointments
                  </h3>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {scheduledUpcomingAppointments.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {scheduledUpcomingAppointments
                    ?.slice(0, 3)
                    .map((appointment, index) => (
                      <div
                        key={index}
                        className="p-3 bg-blue-50 rounded-lg border border-blue-200"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">
                              {formatDateTime(appointment.scheduledTime)}
                            </p>
                            {appointment.doctorId?.firstName &&
                            appointment.doctorId?.lastName ? (
                              <p className="text-sm text-gray-600">
                                Dr. {appointment.doctorId.firstName}{" "}
                                {appointment.doctorId.lastName}
                              </p>
                            ) : appointment.doctorId?.name ? (
                              <p className="text-sm text-gray-600">
                                Dr. {appointment.doctorId.name}
                              </p>
                            ) : null}
                            <p className="text-sm text-gray-600">
                              {appointment.notes || "No notes provided"}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              appointment.status
                            )}`}
                          >
                            {appointment.status}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Past Appointments */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <History className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Past Appointments
                  </h3>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                    {pastAppointments?.length || 0}
                  </span>
                </div>
                <div className="space-y-3">
                  {pastAppointments?.slice(0, 3).map((appointment, index) => (
                    <div
                      key={index}
                      className="p-3 bg-green-50 rounded-lg border border-green-200"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">
                            {formatDateTime(appointment.scheduledTime)}
                          </p>
                          {appointment.doctorId?.firstName &&
                          appointment.doctorId?.lastName ? (
                            <p className="text-sm text-gray-600">
                              Dr. {appointment.doctorId.firstName}{" "}
                              {appointment.doctorId.lastName}
                            </p>
                          ) : appointment.doctorId?.name ? (
                            <p className="text-sm text-gray-600">
                              Dr. {appointment.doctorId.name}
                            </p>
                          ) : null}
                          <p className="text-sm text-gray-600">
                            {appointment.notes || "No notes provided"}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            appointment.status
                          )}`}
                        >
                          {appointment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "beds" && (
          <div className="space-y-6">
            {/* Available Beds Section */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
                <CardTitle className="text-xl font-semibold">Available Beds</CardTitle>
                <Button onClick={fetchAvailableBeds} variant="outline" size="sm" className="gap-2">
                  <Eye className="w-4 h-4" />
                  Refresh Beds
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {availableBeds?.length > 0 ? (
                    availableBeds.map((bed, index) => (
                      <Card key={index} className="overflow-hidden hover:shadow-md transition-shadow duration-200 border-muted">
                        <CardHeader className="pb-3 bg-muted/30">
                          <div className="flex justify-between items-start">
                             <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${bed.status === 'available' ? 'bg-green-100 text-green-600' : 'bg-muted text-muted-foreground'}`}>
                                  <Bed className="w-5 h-5" />
                                </div>
                                <div>
                                  <CardTitle className="text-base">Bed {bed.bedNumber}</CardTitle>
                                  <CardDescription>{bed.ward || "General Ward"}</CardDescription>
                                </div>
                             </div>
                             <Badge
                              variant={
                                bed.status === "available" ? "default" : "secondary"
                              }
                              className={
                                bed.status === "available" ? "bg-green-500 hover:bg-green-600" : ""
                              }
                            >
                              {bed.status}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-4 text-sm space-y-2">
                            <div className="flex justify-between border-b pb-2">
                              <span className="text-muted-foreground">Type</span>
                              <span className="font-medium">{bed.type || "Standard"}</span>
                            </div>
                            {bed.description && (
                              <div className="flex flex-col gap-1">
                                <span className="text-muted-foreground text-xs">Description</span>
                                <span className="text-xs line-clamp-2">{bed.description}</span>
                              </div>
                            )}
                        </CardContent>
                        <CardFooter className="pt-0">
                          {bed.status === "available" ? (
                            <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={() => handleBedRequest(bed)}>
                              <Plus className="w-4 h-4 mr-2" /> Request Bed
                            </Button>
                          ) : (
                             <Button disabled variant="outline" className="w-full">Unavailable</Button>
                          )}
                        </CardFooter>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                      <Bed className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>No beds available at the moment</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Bed Request History */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">Your Bed History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bedHistory?.length > 0 ? (
                    bedHistory.map((bed, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                           <div className="p-2 border rounded-full bg-purple-50 text-purple-600">
                              <Bed className="w-5 h-5" />
                           </div>
                           <div>
                              <h4 className="font-medium">Bed {bed.bedNumber}</h4>
                              <div className="text-sm text-muted-foreground flex gap-3 text-xs mt-1">
                                  <span>Admitted: {formatDateTime(bed.admitted)}</span>
                                  {bed.discharged && <span>• Discharged: {formatDateTime(bed.discharged)}</span>}
                              </div>
                           </div>
                        </div>
                         <Badge
                            variant="outline"
                            className={`capitalize ${
                              bed.status === 'admitted'
                                ? "text-green-600 border-green-200 bg-green-50"
                                : bed.status === 'discharged'
                                ? "text-gray-500 border-gray-200 bg-gray-50"
                                : "text-yellow-600 border-yellow-200 bg-yellow-50"
                            }`}
                          >
                           {bed.status}
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                       <Bed className="w-10 h-10 mx-auto mb-3 opacity-20" />
                       <p>No bed history found</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Bed Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <Card>
                 <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                       <Bed className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                       <p className="text-sm font-medium text-muted-foreground">Available Beds</p>
                       <p className="text-2xl font-bold">{availableBeds?.filter((bed) => bed.status === "available")?.length || 0}</p>
                    </div>
                 </CardContent>
               </Card>
               <Card>
                 <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                       <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                       <p className="text-sm font-medium text-muted-foreground">Total Admissions</p>
                       <p className="text-2xl font-bold">{bedHistory?.length || 0}</p>
                    </div>
                 </CardContent>
               </Card>
               <Card>
                 <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                       <Clock className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                       <p className="text-sm font-medium text-muted-foreground">Average Stay</p>
                       <p className="text-2xl font-bold">
                         {bedHistory?.filter((bed) => bed.discharged).length > 0
                        ? Math.round(
                            bedHistory
                              .filter((bed) => bed.discharged)
                              .reduce((acc, bed) => {
                                const stay =
                                  (new Date(bed.discharged) -
                                    new Date(bed.admitted)) /
                                  (1000 * 60 * 60 * 24);
                                return acc + stay;
                              }, 0) /
                              bedHistory.filter((bed) => bed.discharged).length
                          )
                        : 0}{" "}
                      days
                       </p>
                    </div>
                 </CardContent>
               </Card>
            </div>
          </div>
        )}
      </div>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        onNavigate={handleNavigate}
      />

      {/* Edit Appointment Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Edit Appointment
                </h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200 cursor-pointer"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={editForm.scheduledTime}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        scheduledTime: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={editForm.notes}
                    onChange={(e) =>
                      setEditForm({ ...editForm, notes: e.target.value })
                    }
                    placeholder="Add any notes or special requests..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowEditModal(false)}
                  disabled={actionLoading}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200 cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateAppointment}
                  disabled={actionLoading}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 cursor-pointer disabled:opacity-50"
                >
                  {actionLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bed Request Modal */}
      {showBedRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Request Bed {selectedBed?.bedNumber}
                </h3>
                <button
                  onClick={() => setShowBedRequestModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200 cursor-pointer"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Bed Details:</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    <strong>Bed Number:</strong> {selectedBed?.bedNumber}
                  </p>
                  <p>
                    <strong>Ward:</strong> {selectedBed?.ward || "General Ward"}
                  </p>
                  <p>
                    <strong>Type:</strong> {selectedBed?.type || "Standard"}
                  </p>
                  {selectedBed?.description && (
                    <p>
                      <strong>Description:</strong> {selectedBed.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Request Notes (Optional)
                  </label>
                  <textarea
                    value={bedRequestForm.notes}
                    onChange={(e) =>
                      setBedRequestForm({
                        ...bedRequestForm,
                        notes: e.target.value,
                      })
                    }
                    placeholder="Add any special requirements or notes for your bed request..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowBedRequestModal(false)}
                  disabled={actionLoading}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200 cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitBedRequest}
                  disabled={actionLoading}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 cursor-pointer disabled:opacity-50"
                >
                  {actionLoading ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
