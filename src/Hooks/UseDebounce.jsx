import React, { useEffect, useState } from "react";

const UseDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  console.log(debouncedValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // This cleans up the previous timer
    return () => clearTimeout(timer);
  }, [value, delay]);
};

export default UseDebounce;
