import { useState, useEffect } from 'react';
const useFetchData = (req) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(req);
        const jsonData = await res.json();
        setData(jsonData);
      } catch (err) {
        console.error('error');
      } finally {
        console.log('Loaded data');
      }
    };
    fetchData();
  }, [req]);

  return { data };
};

export default useFetchData;
