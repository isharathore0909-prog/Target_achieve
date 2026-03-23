import React, { useState, useMemo } from "react";
import "./index.css";

// Components
import LoadingScreen from "./components/LoadingScreen";
import ErrorScreen from "./components/ErrorScreen";
import DashboardHeader from "./components/DashboardHeader";
import FilterSection from "./components/FilterSection";
import DataTable from "./components/DataTable";

// Hooks & Utils
import { useDashboardData } from "./hooks/useDashboardData";
import { downloadExcel, downloadPDF } from "./utils/exportUtils";

function Home() {
  const { data, loading, error } = useDashboardData("/data");
  const [filters, setFilters] = useState({
    district: "All",
    department: "All"
  });

  // 🔍 Filter Logic (Memoized for performance)
  const filteredDepartments = useMemo(() => {
    if (filters.department === "All") return data.departments;
    return data.departments.filter(d => d.name === filters.department);
  }, [data.departments, filters.department]);

  const filteredDistricts = useMemo(() => {
    if (filters.district === "All") return data.districts;
    return data.districts.filter(d => d.district === filters.district);
  }, [data.districts, filters.district]);

  // Handlers
  const handleExportExcel = () => downloadExcel(filteredDistricts, filteredDepartments);
  const handleExportPDF = () => downloadPDF(filteredDistricts, filteredDepartments);

  if (error) return <ErrorScreen message={error} />;
  if (loading) return <LoadingScreen />;

  return (
    <div className="container">
      <DashboardHeader
        onExportExcel={handleExportExcel}
        onExportPDF={handleExportPDF}
      />

      <FilterSection
        filters={filters}
        onFilterChange={setFilters}
        districts={data.districts}
        departments={data.departments}
      />

      <DataTable
        filteredDistricts={filteredDistricts}
        filteredDepartments={filteredDepartments}
      />
    </div>
  );
}

export default Home;