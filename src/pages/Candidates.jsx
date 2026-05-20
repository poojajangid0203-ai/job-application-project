import { useState } from "react";

import MainLayout from "../layouts/MainLayout";
import candidatesData from "../data/candidates";
import CandidateCard from "../components/CandidateCard";
import CandidateModal from "../components/CandidateModal";

const Candidates = () => {

  const [search, setSearch] = useState("");

  const filteredCandidates = candidatesData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
  const [selectedCandidate, setSelectedCandidate] = useState(null);

const handleView = (candidate) => {
  setSelectedCandidate(candidate);
};

const closeModal = () => {
  setSelectedCandidate(null);
};

  

  return (
    <MainLayout>

      <h1 className="text-3xl font-bold mb-6">
        Candidates
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search candidates..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg border mb-6 bg-white"
      />

      {/* Candidate Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {filteredCandidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onView={handleView}
          />
        ))}

      </div>
<CandidateModal
  candidate={selectedCandidate}
  onClose={closeModal}
/>
    </MainLayout>
  );
};

export default Candidates;