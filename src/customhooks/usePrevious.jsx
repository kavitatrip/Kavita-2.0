import React, { useEffect, useRef } from 'react'

const usePrevious = (value) => {
    // const [previousValue, setPreviousValue] = useState(value);
    const previousValue = useRef(null);

    useEffect(() => {
        previousValue.current = value;
    }, [value])

  return previousValue.current;
}

export default usePrevious;