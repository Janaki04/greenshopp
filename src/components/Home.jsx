import React from "react";
import Money from "../assets/Money.jpg"
import small from "../assets/small.jpeg"
import tree from "../assets/tree.png"
import Image1 from "../assets/Image1.png"
import imaget from "../assets/Imagetwo.png"
import imagethre from "../assets/Imaget.png"
import imageF from "../assets/imagefour.png"
import imageFive from "../assets/imagef.png"
import imageS from "../assets/imagesix.png"
import { useNavigate } from "react-router-dom";

const plants = [
  {
    id: 0,
    name: "Barberton Daisy",
    price: "$100",
    img:Image1,
  },
  {
    id: 1,
    name: "Angel Wing Begonia",
    price: "$110",
    img: imaget,
  },
  {
    id: 2,
    name: "African Violet",
    price: "$120",
    img: imagethre,
  },
  {
    id: 3,
    name: "Beach Spider Lily",
    price: "$130",
    img: imageF,
  },
  {
    id: 4,
    name: "Blushing Bromeliad",
    price: "$140",
    img: imageFive,
  },
  {
    id: 5,
    name: "Aluminum Plant",
    price: "$150",
    img: imageS,
  },
  {
    id: 6,
    name: "Bird's Nest Fern",
    price: "$160",
    img: imagethre,
  },
  {
    id: 7,
    name: "Broadleaf Lady Palm",
    price: "$170",
    img:Image1,
  },
  {
    id: 8,
    name: "Chinese Evergreen",
    price: "$180",
    img: imaget,
  },
];

const blogs = [
  {
    id: 1,
    title: "Plant Care Tips",
    desc: "Learn how to care for your plants easily.",
    img: imageF,
  },
  {
    id: 2,
    title: "Watering Guide",
    desc: "How often you should water indoor plants.",
    img: imagethre,
  },
  {
    id: 3,
    title: "Best Indoor Plants",
    desc: "Top plants to keep inside your home.",
    img: imageS,
  },
  {
    id: 4,
    title: "Plant Styling Ideas",
    desc: "Decorate your home with beautiful plants.",
    img: imaget,
  },
];

export default function Home() {
  const navigate=useNavigate()
  return (
    <div className="bg-gray-50 min-h-screen text-gray-700">
    
      <section className="bg-white px-6 py-10 flex flex-col lg:flex-row items-center justify-evenly">
        <div className="max-w-lg">
          <p className="text-sm text-gray-400 mb-2">WELCOME TO GREENSHOP</p>
          <h2 className="text-4xl font-bold leading-tight">
            LET’S MAKE A <br />
            <span className="text-green-600">BETTER PLANET</span>
          </h2>
          <p className="text-gray-500 mt-4">
            We are an online plant shop offering a wide range of cheap and trendy plants.
          </p>
          <button onClick={()=>{navigate("shop")}} className="mt-6 bg-green-600 text-white px-6 py-3 rounded">
            SHOP NOW
          </button>
        </div>

        <img
          src={tree}
          className="mt-8 lg:mt-0"
        />
      </section>

   
      <div className="flex flex-col lg:flex-row gap-6 px-6 py-10">

      
        <aside className="bg-white p-5 rounded shadow w-full lg:w-1/4">
          <h3 className="font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li>House Plants</li>
            <li>Potter Plants</li>
            <li>Seeds</li>
            <li>Small Plants</li>
            <li>Big Plants</li>
          </ul>

          <div className="mt-6">
            <h3 className="font-semibold">Price Range</h3>
             <input
              type="range"
              placeholder="Range"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
            <button className="w-full mt-3 bg-green-600 text-white py-2 rounded">
              Filter
            </button>
          </div>

        
          <div className="mt-6 bg-green-50 p-4 text-center rounded">
            <h3 className="text-green-600 text-xl font-bold">Super Sale</h3>
            <p className="text-sm">UP TO 75% OFF</p>
            <img src={Money} className="mx-auto mt-3" />
          </div>
          <h3 className="font-semibold mb-4">Size</h3>
          <ul className="space-y-2 text-sm">
            <li>Small</li>
            <li>Medium</li>
            <li>Large</li>
          </ul>
        </aside>

       
        <div className="flex-1">

        
          <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
            <div className="flex gap-4 text-sm">
              <button className="text-green-600 font-semibold">All Plants</button>
              <button>New Arrivals</button>
              <button>Sale</button>
            </div>

            <select 
              className="p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Default sorting</option>
            </select>
          </div>

      
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 border-4 border-gray-400 p-4">
            {plants.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded shadow hover:shadow-lg">
                <img src={p.img} className="w-full h-40 object-cover rounded" />
                <h4 className="mt-3">{p.name}</h4>
                <p className="text-green-600 font-semibold">{p.price}</p>
              </div>
            ))}
          </div>

        
          <div className="flex justify-end gap-2 mt-6">
            {[1,2,3,4].map((n) => (
              <button key={n} className={`px-3 py-1 border ${n===1 ? "bg-green-600 text-white" : ""}`}>
                {n}
              </button>
            ))}
          </div>

        </div>
      </div>

    
      <section className="grid md:grid-cols-2 gap-6 px-6 py-10">
        <div className="bg-white p-6 flex items-center justify-between rounded shadow">
          <img style={{height:300, width:"100%"}} src={imagethre} />
          <div>
            <h3 className="font-bold">SUMMER CACTUS & SUCCULENTS</h3>
            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded">
              Find More
            </button>
          </div>
        </div>

        <div className="bg-white p-6 flex items-center justify-between rounded shadow">
          <img style={{height:400, width:"100%"}} src={tree} />
          <div>
            <h3 className="font-bold">STYLING TRENDS & MUCH MORE</h3>
            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded">
              Find More
            </button>
          </div>
        </div>
      </section>

   
      <section className="px-6 py-10 bg-gray-100">
        <h2 style={{color:"green"}} className="text-center  text-2xl font-bold mb-6">Our Blog Posts</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {blogs.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded shadow">
              <img style={{height:200, width:"100%"}} src={item.img} alt={item.title} />
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-2">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}