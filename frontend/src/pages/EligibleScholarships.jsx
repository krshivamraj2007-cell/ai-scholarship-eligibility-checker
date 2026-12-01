import { API_BASE_URL } from "../config";
import React, { useEffect, useState } from "react";

function EligibleScholarships({ user, onBack }) {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showEligible, setShowEligible] = useState(false);

  useEffect(() => {
    const fetchEligibleSchemes = async () => {
      try {
        setLoading(true);
        setError("");

        if (!user?.id) {
          throw new Error("Student user ID is missing. Please log in again.");
        }

        const response = await fetch(
            `${API_BASE_URL}/eligible-schemes/${user.id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Unable to fetch eligible scholarships."
          );
        }

        const eligibleSchemes = (data.matched_schemes || []).filter(
          (scheme) => scheme.status === "eligible"
        );

        setSchemes(eligibleSchemes);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEligibleSchemes();
  }, [user?.id]);

  return (
    <div className="schemes-container">
      <button className="back-btn" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <div className="schemes-header">
        <h1>My Eligible Scholarships</h1>
        <p>
          Scholarships for which you meet the recorded eligibility criteria.
        </p>
      </div>

      {loading && <p>Checking your scholarship eligibility...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <>
          <p>Total Eligible Scholarships: {schemes.length}</p>

          {schemes.length === 0 ? (
            <p>
              No confirmed eligible scholarships found for your current profile.
              You can explore all schemes in Government Schemes.
            </p>
          ) : (
            <div className="schemes-grid">
              {schemes.map((scheme) => (
                <div className="scheme-card" key={scheme.scheme_id}>
                  <span>Eligible</span>

                  <h2>{scheme.scheme_name}</h2>

                  <p>{scheme.benefits}</p>

                  <a
                    href={scheme.official_source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Official Website →
                  </a>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default EligibleScholarships;
