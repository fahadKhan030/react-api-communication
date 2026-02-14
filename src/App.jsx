import React, { useState } from "react";
import Navbar from "./Component/Navbar";
import Store from "./Component/Store";
import "./App.css";

const App = () => {
  const [Text, setText] = useState("");
  console.log(Text);

  return (
    <div className=" w-full flex flex-col my-10 justify-center items-center">
      <Navbar Text={Text} setText={setText} />
      <Store Text={Text} />
    </div>
  );
};

export default App;
