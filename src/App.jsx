import React from "react";
import Navbar from "./Component/Navbar";
import Store from "./Component/Store";
import "./App.css";

const App = () => {
  return (
    <div className=" w-full flex flex-col my-10 justify-center items-center">
      <Navbar />
      <Store />
    </div>
  );
};

export default App;
