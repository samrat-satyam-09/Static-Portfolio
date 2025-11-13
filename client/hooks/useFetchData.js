import axios from 'axios';
import { useState, useEffect } from 'react';


function useFetchData(apiEndpoint) {
  const [alldata, setAllData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (initialLoad) {
      setInitialLoad(false);
      setLoading(false);
      return;
    }
    setLoading(true);

    const fetchAllData = async () => {
      try {
        const res = await axios.get(apiEndpoint);
        const alldata = res.data;
        setAllData(alldata);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    }
    // fetch blog data only if category exists
    if (apiEndpoint) {
      fetchAllData();
    }
  }, [initialLoad, apiEndpoint]);
  return { alldata, loading };
}

export default useFetchData;
