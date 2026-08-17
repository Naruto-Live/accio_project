import { useState } from "react";
import "./App.css";

function App() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    // Validate pincode
    if (!/^\d{6}$/.test(pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    setLoading(true);
    setError("");
    setData([]);
    setFilter("");

    try {
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch postal data.");
      }

      const result = await response.json();

      console.log(result);

      if (result[0].Status !== "Success") {
        setError(result[0].Message);
        return;
      }

      setData(result[0].PostOffice);
    } catch (err) {
      console.log("API Error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Filter post offices by name
  const filteredData = data.filter((office) =>
    office.Name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="app">
      <div className="container">

        <h1>Pincode Lookup</h1>

        <div className="search-section">
          <label>Enter Pincode</label>

          <input
            type="text"
            placeholder="Pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />

          <button onClick={handleLookup}>
            Lookup
          </button>
        </div>

        {/* Loader */}
        {loading && <div className="loader"></div>}

        {/* Error */}
        {error && <p className="error">{error}</p>}

        {/* Results */}
        {data.length > 0 && (
          <div className="results-section">

            <p>
              Pincode: <strong>{data[0].Pincode}</strong>
            </p>

            <p>
              Message: Number of pincode(s) found: {data.length}
            </p>

            {/* Filter */}
            <input
              type="text"
              placeholder="Filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />

            {/* No filtered results */}
            {filteredData.length === 0 ? (
              <p className="error">
                Couldn't find the postal data you're looking for...
              </p>
            ) : (
              <div className="cards">

                {filteredData.map((office, index) => (
                  <div className="card" key={index}>

                    <p>
                      <strong>Name</strong>
                      {office.Name}
                    </p>

                    <p>
                      <strong>Branch Type</strong>
                      {office.BranchType}
                    </p>

                    <p>
                      <strong>Delivery Status</strong>
                      {office.DeliveryStatus}
                    </p>

                    <p>
                      <strong>District</strong>
                      {office.District}
                    </p>

                    <p>
                      <strong>Division</strong>
                      {office.Division}
                    </p>

                    <p>
                      <strong>State</strong>
                      {office.State}
                    </p>

                  </div>
                ))}

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default App;