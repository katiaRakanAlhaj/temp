import React, { useEffect, useState } from "react";
import instance from "../data/instance";

const useFetchData = (url) => {
  const [data, setData] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      setLoading(true);
      await instance({
        url: `${url}`,
        method: "GET",
      }).then((res) => {
        setData(res.data);
        console.log("data",res.data);
        setLoading(false);
      });
    } catch (e) {
      console.log(e);
      setLoading(false);
      setError(e);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { getData, data, isLoading, error };
};

export default useFetchData;
