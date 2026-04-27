import React from "react";


export default function Footer() {
  return (
    <footer className="bg-white border-t mt-10 px-6 py-6">
      <div className="grid md:grid-cols-4 gap-6 text-gray-600">
        <div>
          <h4 className="font-bold text-green-600">GREENSHOP</h4>
          <p className="text-sm mt-2">
            Online plant shop with best prices.
          </p>
        </div>

        <div>
          <h4 className="font-semibold">My Account</h4>
          <ul className="text-sm mt-2 space-y-1">
            <li>Account</li>
            <li>Orders</li>
             <li>Contact us</li>
            <li>Career</li>
            <li>Specials</li>

          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Help</h4>
          <ul className="text-sm mt-2 space-y-1">
            <li>Help Center</li>
            <li>How to Buy</li>
               <li>Shipping & Delivery</li>
            <li>Product Policy</li>
               <li>How to Return</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Newsletter</h4>
          <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <p className="text-center text-sm mt-6 text-gray-400">
        © 2026 GreenShop
      </p>
    </footer>
  );
}