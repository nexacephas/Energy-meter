import React, { useEffect, useState } from "react";
import { ref, query, orderByKey, limitToLast, startAt, endBefore, get } from "firebase/database";
import { database } from "../../firebase/firebase";
import "./History.css";

const PAGE_SIZE = 20;

const History = () => {
  const [historyData, setHistoryData] = useState([]);
  const [pageKeys, setPageKeys] = useState([]); // keys for each page
  const [currentPage, setCurrentPage] = useState(0); // page index, 0 = latest
  const [loading, setLoading] = useState(false);

  const fetchPage = async (pageIndex) => {
    setLoading(true);
    try {
      const historyRef = ref(database, "history");
      let q;

      if (pageIndex === 0) {
        // latest page
        q = query(historyRef, orderByKey(), limitToLast(PAGE_SIZE));
      } else {
        const startKey = pageKeys[pageIndex - 1]; // use previous page's first key
        q = query(historyRef, orderByKey(), endBefore(startKey), limitToLast(PAGE_SIZE));
      }

      const snapshot = await get(q);
      if (snapshot.exists()) {
        const val = snapshot.val();
        const pageData = Object.keys(val)
          .map((key) => ({
            id: key,
            timestamp: new Date(val[key].timestamp * 1000).toLocaleString(),
            voltage: val[key].voltage,
            current: val[key].current,
            frequency: val[key].frequency,
            power: val[key].power,
            energy: val[key].energy,
            powerFactor: val[key].power_factor,
            co2: val[key].co2_emission_kg,
            relay: val[key].relay_state ? "ON" : "OFF",
          }))
          .sort((a, b) => b.id.localeCompare(a.id)); // latest first

        setHistoryData(pageData);
        setPageKeys((prev) => {
          const newKeys = [...prev];
          newKeys[pageIndex] = pageData[0]?.id; // first key of this page
          return newKeys;
        });
      } else {
        setHistoryData([]);
      }
    } catch (err) {
      console.error("Error fetching history page:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPage(0); // load latest page on mount
  }, []);

  const handlePrev = () => {
    if (currentPage < pageKeys.length) {
      fetchPage(currentPage + 1);
      setCurrentPage(currentPage + 1);
    }
  };

  const handleNext = () => {
    if (currentPage > 0) {
      fetchPage(currentPage - 1);
      setCurrentPage(currentPage - 1);
    }
  };

  const downloadCSV = () => {
    const header = [
      "Timestamp",
      "Voltage",
      "Current",
      "Frequency",
      "Power",
      "Energy",
      "Power Factor",
      "CO₂",
      "Relay",
    ];
    const rows = historyData.map((entry) => [
      entry.timestamp,
      entry.voltage,
      entry.current,
      entry.frequency,
      entry.power,
      entry.energy,
      entry.powerFactor,
      entry.co2,
      entry.relay,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header, ...rows].map((e) => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `smart_meter_history_page_${currentPage + 1}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="history-page">
      <h2>Smart Meter History</h2>
      <button className="download-btn" onClick={downloadCSV} disabled={loading}>
        Download CSV
      </button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-container">
          <table className="history-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Voltage (V)</th>
                <th>Current (A)</th>
                <th>Frequency (Hz)</th>
                <th>Power (W)</th>
                <th>Energy (kWh)</th>
                <th>Power Factor</th>
                <th>CO₂ (kg)</th>
                <th>Relay</th>
              </tr>
            </thead>
            <tbody>
              {historyData.length > 0 ? (
                historyData.map((entry) => (
                  <tr key={entry.id}>
                    <td>{entry.timestamp}</td>
                    <td>{entry.voltage}</td>
                    <td>{entry.current}</td>
                    <td>{entry.frequency}</td>
                    <td>{entry.power}</td>
                    <td>{entry.energy}</td>
                    <td>{entry.powerFactor}</td>
                    <td>{entry.co2}</td>
                    <td>{entry.relay}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center" }}>
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="pagination">
        <button onClick={handleNext} disabled={currentPage === 0 || loading}>
          Newer
        </button>
        <span>Page {currentPage + 1}</span>
        <button onClick={handlePrev} disabled={historyData.length < PAGE_SIZE || loading}>
          Older
        </button>
      </div>
    </div>
  );
};

export default History;
