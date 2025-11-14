import axios from "axios";
import { useState, useEffect } from "react";

function useFetchData(apiEndpoint) {
  const [alldata, setAllData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!apiEndpoint) return;

    setLoading(true);

    const fetchData = async () => {
      try {
        const res = await axios.get(apiEndpoint);
        setAllData(res.data || []);   // Prevent undefined
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [apiEndpoint]);

  return { alldata, loading };
}

export default useFetchData;
