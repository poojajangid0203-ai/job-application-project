const CandidateCard = ({ candidate, onView }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow">

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-xl font-bold">
            {candidate.name}
          </h2>

          <p className="text-gray-500">
            {candidate.role}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-sm text-white ${
            candidate.status === "Selected"
              ? "bg-green-500"
              : candidate.status === "Pending"
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
        >
          {candidate.status}
        </span>

      </div>

      <div className="mt-4">

        <p>
          Score:
          <span className="font-bold ml-2">
            {candidate.score}
          </span>
        </p>

        <button
          onClick={() => onView(candidate)}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          View Details
        </button>

      </div>

    </div>
  );
};

export default CandidateCard;