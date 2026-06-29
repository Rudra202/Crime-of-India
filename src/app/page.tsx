import Hero from "@/components/Hero";
import DashboardStats from "@/components/DashboardStats";
import CategoryCharts from "@/components/CategoryCharts";
import YearlyTrends from "@/components/YearlyTrends";
import StateTable from "@/components/StateTable";
import StateCompare from "@/components/StateCompare";
import Correlation from "@/components/Correlation";
import NewsFeed from "@/components/NewsFeed";
import Helpline from "@/components/Helpline";
import YearSelector from "@/components/YearSelector";
import CategorySelector from "@/components/CategorySelector";
import TopLists from "@/components/TopLists";
import IndiaMap from "@/components/IndiaMap";
import Heatmap from "@/components/Heatmap";
import DataExport from "@/components/DataExport";
import CrimeBot from "@/components/CrimeBot";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard Overview
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Key metrics across all states and crime categories
          </p>
        </div>
        <div className="space-y-3 mb-8">
          <YearSelector />
          <CategorySelector />
        </div>
        <DashboardStats />
      </section>

      <section id="toplists" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Top Rankings
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Most dangerous and safest states by crime rate
          </p>
        </div>
        <TopLists />
      </section>

      <section id="map" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Crime Map
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Geographic distribution of crime rates across India
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <IndiaMap />
          <Heatmap />
        </div>
      </section>

      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Categories
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Breakdown of crimes by category across all states
          </p>
        </div>
        <CategoryCharts />
      </section>

      <section id="trends" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Yearly Trends
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Crime trends from 2018 to 2025 across all categories
          </p>
        </div>
        <YearlyTrends />
      </section>

      <section id="states" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            State-wise Data
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Total crimes by state with population and literacy context
          </p>
        </div>
        <StateTable />
      </section>

      <section id="compare" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Compare States
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Select two states to compare their crime metrics
          </p>
        </div>
        <StateCompare />
      </section>

      <section id="correlation" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Literacy vs Crime Rate
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Examining the correlation between literacy rates and crime per capita
          </p>
        </div>
        <Correlation />
      </section>

      <section id="news" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="flex items-center justify-between mb-6">
          <div className="text-center flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              News Feed
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Latest crime-related news across India
            </p>
          </div>
          <div className="shrink-0 ml-4">
            <DataExport />
          </div>
        </div>
        <NewsFeed />
      </section>

      <section id="helpline" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Emergency Helplines
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            National emergency and crime reporting numbers
          </p>
        </div>
        <Helpline />
      </section>

      <CrimeBot />
    </>
  );
}
