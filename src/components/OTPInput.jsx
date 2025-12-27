import { useState, useRef, useEffect } from "react";

export default function OTPInput() {
  const defaultDigits = 5;
  //making an array of digits to fill with otpdigit
  const [otpDigit, setOtpDigit] = useState(new Array(defaultDigits).fill(""));
  const inputRef = useRef([]);

  useEffect(() => {
    inputRef?.current[0]?.focus(); //focusing on pageload
  }, []);

  const handleOtpInput = (value, index) => {
    if (isNaN(value)) return; //not allowing letters or characters in my otp field
    const newArr = [...otpDigit];
    newArr[index] = value.slice(-1); //should allow only last typed digit
    setOtpDigit(newArr); 

    //here we are dealing with the input value as an index of the otpdigit array, directly we can't mutate the original array

    value.trim() && inputRef?.current[index + 1]?.focus(); //focusing on next input while typing 
  };
  const handleKeyDown = (e, index) => {

    //handling backspace key to delete the current, then to previous digit

    if (!e.target.value && e.key === "Backspace") {
      inputRef?.current[index - 1]?.focus();
    }
  };
  return (
    <>
      <h1>Validate OTP</h1>
      <div className="flex flex-row gap-4 justify-center-safe">
        {otpDigit.map((digit, index) => (
          <input
            className="w-8 h-8 border-1 rounded-sm p-1"
            key={index}
            ref={(input) => {
              if (input) inputRef.current[index] = input; 
              //as we are dealing with index, so we have to make ref that way, not directly with otpdigit, 
              //it should deal with index
            }}
            value={otpDigit[index]}
            onChange={(e) => handleOtpInput(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
      </div>
    </>
  );
}
