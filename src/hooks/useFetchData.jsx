import { useCallback, useEffect, useRef, useState } from "react";
import { fetchShared, isFresh, readCache } from "../data/apiCache";

const EMPTY = [];

const initialState = (url) => {
  const cached = readCache(url);
  return {
    url,
    data: cached ? cached.data : EMPTY,
    isLoading: Boolean(url) && !cached,
    error: "",
  };
};

// Pass a falsy url to skip the request.
const useFetchData = (url) => {
  const [stored, setState] = useState(() => initialState(url));
  const currentUrl = useRef(url);

  // When the url changes, never show the previous url's data.
  const state = stored.url === url ? stored : initialState(url);

  const getData = useCallback(async () => {
    if (!url) return;
    try {
      const data = await fetchShared(url);
      if (currentUrl.current !== url) return;
      setState((prev) =>
        prev.url === url &&
        !prev.isLoading &&
        JSON.stringify(prev.data) === JSON.stringify(data)
          ? prev
          : { url, data, isLoading: false, error: "" }
      );
    } catch (error) {
      console.error(error);
      if (currentUrl.current !== url) return;
      const cached = readCache(url);
      setState({
        url,
        data: cached ? cached.data : EMPTY,
        isLoading: false,
        // Keep showing saved data if only the refresh failed.
        error: cached ? "" : error,
      });
    }
  }, [url]);

  useEffect(() => {
    currentUrl.current = url;
    setState((prev) => (prev.url === url ? prev : initialState(url)));
    if (!isFresh(readCache(url))) getData();
    return () => {
      currentUrl.current = null;
    };
  }, [url, getData]);

  const { data, isLoading, error } = state;
  return { getData, data, isLoading, error };
};

export default useFetchData;
