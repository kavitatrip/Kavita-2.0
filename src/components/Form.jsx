import React, { useState } from "react";

const Form = () => {
  const [formFields, setFormFields] = useState({
    name: "",
    mobileNum: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(false);

  // const handleChangeFields = (e) => {
  //   console.log(e.target.value);
  //   setFormFields({
  //     ...formFields,
  //     [e.target.name]: e.target.value,
  //   });
  //   setError("");
  //   setIsValid(false);
  // };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!formFields.name.trim()) {
      setError("Name is required");
      return;
    }
    if (!formFields.email.trim()) {
      setError("email is required");
      return;
    }
    if (!formFields.mobileNum.trim()) {
      setError("Mobile number is required");
      return;
    }
    if (!formFields.password.trim()) {
      setError("Please enter password");
      return;
    }

    setError(null);
    setIsValid(true);
    alert("Form submitted successfully!");

    setFormFields({
      name: "",
      mobileNum: "",
      email: "",
      password: "",
    });
  };

  return (
    <div>
      Form
      <form
        className="flex flex-col gap-3 justify-self-center w-50"
        onSubmit={handleFormSubmit}
      >
        <input
          name="name"
          className="border text-black"
          value={formFields.name}
          onChange={(e) => (
            setFormFields((prev) => ({
              ...prev,
              name: e.target.value
            }))
          )}
        />
        <input
          name="mobileNum"
          className="border"
          value={formFields.mobileNum}
         onChange={(e) => (
            setFormFields((prev) => ({
              ...prev,
              mobileNum: e.target.value
            }))
          )}
          type="number"
        />
        <input
          name="email"
          className="border"
          value={formFields.email}
          onChange={(e) => (
            setFormFields((prev) => ({
              ...prev,
              email: e.target.value
            }))
          )}
        />
        <input
          name="password"
          className="border"
          value={formFields.password}
          onChange={(e) => (
            setFormFields((prev) => ({
              ...prev,
              password: e.target.value
            }))
          )}
        />

        {error && <p>{error}</p>}

        <div>
          <button type="submit">Submit</button>
        </div>
        {isValid && (
          <p>
            {formFields.name}
            {formFields.email}
            {formFields.email}
          </p>
        )}
      </form>
    </div>
  );
};

export default Form;
