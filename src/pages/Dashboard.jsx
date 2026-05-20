import MainLayout from "../layouts/MainLayout";
import SummaryCard from "../components/SummaryCard";

const Dashboard = () => {
  return (
    <MainLayout>

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <SummaryCard
          title="Total Jobs"
          count="12"
        />

        <SummaryCard
          title="Total Candidates"
          count="120"
        />

        <SummaryCard
          title="Selected"
          count="45"
        />

        <SummaryCard
          title="Rejected"
          count="20"
        />

      </div>

    </MainLayout>
  );
};

export default Dashboard;