import React from "react";
import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";

const App = () => {
  // const name = "Test";
  // const price = 1244;
  // const isAdmin = true;
  // const students = ["test1", "test2", "test3", "test4"];

    const products = [
  {
    id: 1,
    title: "Laptop",
    description: "High-performance laptop",
    price: 120000,
    availableStock: 10
  },
  {
    id: 2,
    title: "Smartphone",
    description: "Latest Android smartphone",
    price: 65000,
    availableStock: 15
  },
  {
    id: 3,
    title: "Headphones",
    description: "Wireless noise-cancelling headphones",
    price: 8500,
    availableStock: 20
  },
  {
    id: 4,
    title: "Keyboard",
    description: "Mechanical gaming keyboard",
    price: 5500,
    availableStock: 8
  },
  {
    id: 5,
    title: "Mouse",
    description: "Wireless optical mouse",
    price: 2500,
    availableStock: 25
  }
];
  
  return (
    <>
      <Navbar cartQuantity={10} />
      {/* <Hero /> */}
      
      {/* {[1,2,3,4,5,6,7,8,9].map((item, index) => (
        <p key={index}>{item}</p>
      ))} */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {products.map((item) => (
          <ProductCard key={item.id} data={item} />
        ))}
      </div>

      {/* <h1 className="text-4xl font-bold">Welcome {name}</h1>
      {price}
      <h2>Your name is {name}</h2>
      <p>Your Role is {isAdmin ? "Admin" : "User"}</p>
      <ul>
        {students.map((stu) => {
          return <li>{stu}</li>;
        })}
      </ul> */}
    </>
  );
};

export default App;
