import React, { useState, useEffect, useRef } from "react";
// import UseDebounce from "../Hooks/UseDebounce";

const Store = ({ Text }) => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState("all");

  useEffect(() => {
    fetch(`https://dummyjson.com/products/search?q=${Text}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.products);
        console.log(data.products);
        setLoading(false);
      });
    console.log(product);
  }, [filterCat, Text]);

  const cati = (name) => {
    setFilterCat(name);
    setisactive(true);
  };

  return (
    <div className="mt-30 max-w-[1400px] px-4  flex justify-start items-start w-full flex-col">
      <div>
        <h2 className="text-4xl font-semibold">Store</h2>
        <div className="flex gap-5 text-xl items-center font-medium mt-5">
          <button
            className={` ${filterCat === "all" ? "px-2 py-1 border rounded-2xl" : ""}`}
            onClick={() => cati("all")}
          >
            ALL
          </button>
          <button
            className={` ${filterCat === "watch" ? "px-2 py-1 border rounded-2xl" : ""}`}
            onClick={() => cati("watch")}
          >
            Watch
          </button>
          <button
            className={` ${filterCat === "laptop" ? "px-2 py-1 border rounded-2xl" : ""}`}
            onClick={() => cati("laptop")}
          >
            Laptop
          </button>
          <button
            className={` ${filterCat === "computer" ? "px-2 py-1 border rounded-2xl" : ""}`}
            onClick={() => cati("computer")}
          >
            Computers
          </button>
        </div>
      </div>

      {loading ? (
        <div className="w-full  mt-30 flex justify-center items-center">
          <h2 className="w-10 h-10 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin"></h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center w-full">
          {product.map((items) => {
            return (
              <article className="mt-10  hover:scale-105 transition-transform duration-300 hover:pointer-cursor max-w-[300px]">
                <div>
                  <div className="px-4 py-3  rounded-2xl mb-5 bg-[#f6f7f7]">
                    <img src={items.images[0]} alt="" className="" />
                  </div>
                  <div>
                    <h5 className="text-xl font-medium">{items.title}</h5>
                    <p className="text-gray-400">{items.description}</p>
                    <span className="font-medium">${items.price}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Store;
