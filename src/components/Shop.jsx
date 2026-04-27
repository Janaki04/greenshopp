import React, { useState } from "react";
import Money from "../assets/Money.jpg"
import small from "../assets/small.jpeg"
import tree from "../assets/tree.png"
import Image1 from "../assets/Image1.png"
import imaget from "../assets/Imagetwo.png"
import imagethre from "../assets/Imaget.png"
import imageF from "../assets/imagefour.png"
import imageFive from "../assets/imagef.png"
import imageS from "../assets/imagesix.png"


const products = [
  {
    id: 0,
    name: "Barberton Daisy",
    price: "$100",
    img:Image1,
  },
 
  {
    id: 1,
    name: "Beach Spider Lily",
    price: "$130",
    img: imageF,
  },
  {
    id: 2,
    name: "Blushing Bromeliad",
    price: "$140",
    img: imageFive,
  },
  {
    id: 3,
    name: "Aluminum Plant",
    price: "$150",
    img: imageS,
  },
    {
    id: 3,
    name: "Aluminum Plant",
    price: "$150",
    img: imageF,
  }
];



export default function Shop() {
  const [page, setPage] = useState("product"); // product | cart | checkout

  return (
    <div className="bg-gray-50 min-h-screen">

    
      <div className="bg-white shadow p-4 flex gap-4">
        <button onClick={() => setPage("product")}>Product</button>
        <button onClick={() => setPage("cart")}>Cart</button>
        <button onClick={() => setPage("checkout")}>Checkout</button>
      </div>

   
      {page === "product" && <ProductPage />}
      {page === "cart" && <CartPage />}
      {page === "checkout" && <CheckoutPage />}
    </div>
  );
}


function ProductPage() {
  return (
    <div className="p-6">

      <div className="bg-white p-6 rounded shadow grid md:grid-cols-2 gap-8 items-start">
        
    
        <div className="flex justify-center">
          <img
            src={Money}
            alt="plant"
            className="w-64 h-64 object-contain"
          />
        </div>

     
        <div>
          <h2 className="text-2xl font-bold">Barberton Daisy</h2>
          <p className="text-green-600 text-xl mt-2">$119.00</p>

          <p className="text-gray-500 mt-4">
            The ceramic cylinder planters come with a wooden stand to help elevate your plants.
          </p>

          {/* SIZE */}
          <div className="mt-4">
            <p className="font-semibold mb-2">Size:</p>
            <div className="flex gap-2 justify-center">
              {["S", "M", "L", "XL"].map((s) => (
                <button key={s} className="border px-3 py-1 rounded hover:border-green-600">
                  {s}
                </button>
              ))}
            </div>
          </div>

        
          <div className="flex gap-3 mt-6 justify-center">
            <button className="bg-green-600 text-white px-5 py-2 rounded">
              BUY NOW
            </button>
            <button className="border px-5 py-2 rounded">
              ADD TO CART
            </button>
          </div>
        </div>
      </div>

   
      <div className="bg-white p-6 rounded shadow mt-8">
        <h3 className="text-lg font-semibold mb-3">Product Description</h3>
        <p className="text-gray-600">
         The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam fringilla augue nec est tristique auctor. Donec non est at libero vulputate rutrum. Morbi ornare lectus quis justo gravida semper. Nulla tellus mi, vulputate adipiscing cursus eu, suscipit id nulla.
         Pellentesque aliquet, sem eget laoreet ultrices, ipsum metus feugiat sem, quis fermentum turpis eros eget velit. Donec ac tempus ante. Fusce ultricies massa massa. Fusce aliquam, purus eget sagittis vulputate, sapien libero hendrerit est, sed commodo augue nisi non neque. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tempor, lorem et placerat vestibulum, metus nisi posuere nisl, in accumsan elit odio quis mi. Cras neque metus, consequat et blandit et, luctus a nunc. Etiam gravida vehicula tellus, in imperdiet ligula euismod eget. The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground. 
        </p>
      </div>

     
      <RelatedProducts />
    </div>
  );
}


function CartPage() {
  return (
    <div className="p-6">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>

        {products.slice(0, 3).map((p) => (
          <div key={p.id} className="flex justify-between border-b py-2">
            <span>{p.name}</span>
            <span>{p.price}</span>
          </div>
        ))}

        <p className="mt-4 font-bold text-green-600">$2699.00</p>
      </div>

      <RelatedProducts />
    </div>
  );
}


function CheckoutPage() {
  return (
    <div className="p-6">
      <div className="bg-white p-6 rounded shadow grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
            <input
              type="FirstName"
              placeholder="First Name"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
            <input
              type="LastName"
              placeholder="Last Name"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
            <input
              type="Email"
              placeholder="Email"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="border p-4 rounded">
          <h3 className="font-semibold mb-2">Your Order</h3>
          <p className="text-green-600 font-bold">$2699.00</p>

          <button className="bg-green-600 text-white w-full mt-4 py-2 rounded">
            Place Order
          </button>
        </div>
      </div>

      <RelatedProducts />
    </div>
  );
}


function RelatedProducts() {
  return (
    <div className="mt-10">
      <h3 className="text-lg font-semibold mb-4">Related Products</h3>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-3 rounded shadow text-center">
            <img src={p.img} className="mx-auto mb-2" />
            <p className="text-sm">{p.name}</p>
            <p className="text-green-600 text-sm font-semibold">
              {p.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}