const CandidateModal = ({ candidate, onClose }) => {

  if (!candidate) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-[90%] max-w-lg rounded-xl p-6 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4">
          {candidate.name}
        </h2>

        <div className="space-y-3">

          <p>
            <span className="font-semibold">
              Role:
            </span>
            {" "}
            {candidate.role}
          </p>

          <p>
            <span className="font-semibold">
              Score:
            </span>
            {" "}
            {candidate.score}
          </p>

          <p>
            <span className="font-semibold">
              Status:
            </span>
            {" "}
            {candidate.status}
          </p>

          <p>
            <span className="font-semibold">
              Experience:
            </span>
            {" "}
            {candidate.experience}
          </p>

          <div>
            <span className="font-semibold">
              Skills:
            </span>

            <div className="flex gap-2 mt-2 flex-wrap">

              {candidate.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default CandidateModal;