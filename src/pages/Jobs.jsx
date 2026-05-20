import MainLayout from "../layouts/MainLayout";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";

const Jobs = () => {
  return (
    <MainLayout>

      <h1 className="text-3xl font-bold mb-6">
        Jobs
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {jobs.map((item) => (
          <JobCard
            key={item.id}
            job={item}
          />
        ))}

      </div>

    </MainLayout>
  );
};

export default Jobs;