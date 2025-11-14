import { useState, useEffect } from "react";
import { api } from "@/utils/api";

function useFetchData(path) {
  const [alldata, setAllData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (initialLoad) {
      setInitialLoad(false);
      setLoading(false);
      return;
    }

    if (!path) return;

    setLoading(true);

    const fetchAllData = async () => {
      try {
        const res = await api.get(path);
        const data = await res.json();
        setAllData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [initialLoad, path]);

  return { alldata, loading };
}

export default useFetchData;
