import React from "react";
import MonthlySummary from "./MonthlySummary";
import AnalyticsCategorySummary from "./AnalyticsCategorySummary";
import AnalyticsMonthlySummary from "./AnalyticsMonthlySummary";

export default function AnalyticsDashboard() {
  return (
    <div className="grid-section alerts-analytics">
      <MonthlySummary />
      <AnalyticsCategorySummary />
      <AnalyticsMonthlySummary />
    </div>
  );
}
