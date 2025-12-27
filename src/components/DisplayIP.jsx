import React from "react";
import { useFetch } from "../customhooks/useFetch"

const DisplayIP = () => {
  const { data, loading, error } = useFetch("https://dummyjson.com/users");
  console.log(data.users);
  
  return (
    <div>
      DisplayIP
      {data.users?.map((user) => (
        <li>{user.firstName}</li>
      ))}    
    </div>
  );
};

export default DisplayIP;
