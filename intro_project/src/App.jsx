import React from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

const App = () => {
  const name = "Test";
  const price = 1244;
  const isAdmin = true;
  const students = ["test1", "test2", "test3", "test4"];
  return (
    <>
      <Navbar />
      <Hero />
      <h1 className="text-4xl font-bold">Welcome {name}</h1>
      {price}
      <h2>Your name is {name}</h2>
      <p>Your Role is {isAdmin ? "Admin" : "User"}</p>
      <ul>
        {students.map((stu) => {
          return <li>{stu}</li>;
        })}
      </ul>
    </>
  );
};

export default App;
