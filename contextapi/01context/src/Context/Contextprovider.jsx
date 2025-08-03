import { useState } from "react";
import React from "react";
import Context from "./Context";

let Contextprovider = ({ Children }) => {
  let [user, setuser] = useState(null);
  return (
    <Context.Provider value={{ user, setuser }}>{Children}</Context.Provider>
  );
};

export default Contextprovider;
