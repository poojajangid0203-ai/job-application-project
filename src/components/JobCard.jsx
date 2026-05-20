const JobCard = ({ job }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow">

      <h2 className="text-xl font-bold">
        {job.title}
      </h2>

      <p className="text-gray-500 mt-2">
        {job.company}
      </p>

      <div className="mt-4 flex justify-between">

        <span>
          Openings: {job.openings}
        </span>

        <span
          className={`px-3 py-1 rounded-full text-sm text-white ${
            job.status === "Open"
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        >
          {job.status}
        </span>

      </div>

    </div>
  );
};

export default JobCard;