import { useEffect, useState } from "react";
import axios from "axios";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const BASE_URL = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_BACKEND_URL) || "";

  const buildUrl = (u) => {
    // absolute URL => return as-is
    if (/^https?:\/\//.test(u)) return u;
    // if BASE_URL is provided and looks like a host (may include protocol), join cleanly
    if (BASE_URL) return `${BASE_URL.replace(/\/+$/,'')}/${u.replace(/^\/+/,"")}`;
    // otherwise use relative path (works with Vite proxy configured for /api)
    return u;
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const requestUrl = buildUrl(url);
        const res = await axios.get(requestUrl);
        console.log("URL:", requestUrl);
        setData(res.data);
      } catch (err) {
        setError(err);
      }
      setLoading(false);
    };
    fetchData();
  }, [url, BASE_URL]);

  const reFetch = async () => {
    setLoading(true);
    try {
      const res = await axios.get(buildUrl(url));
      setData(res.data);
    } catch (err) {
      setError(err);
    }
    setLoading(false);
  };

  return { data, loading, error, reFetch };
};

export default useFetch;
