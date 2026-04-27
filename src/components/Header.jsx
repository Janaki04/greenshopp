import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [showModal, setShowModal] = useState(false);
  const [tab, setTab] = useState("login"); // login | register

  return (
    <>
      <header className="flex justify-between items-center px-6 py-3 bg-white shadow">
        
        <h1
          style={{ color: "green", fontSize: 26 }}
          className="font-bold"
        >
          GREENSHOP
        </h1>

        <nav className="hidden md:flex gap-6">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <Link to="/shop" className="hover:text-green-600">Shop</Link>
          <Link to="/plant-care" className="hover:text-green-600">Plant Care</Link>
        </nav>

        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Login
        </button>
      </header>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          
          <div className="bg-white w-full max-w-md p-6 rounded shadow-lg relative">
            
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-3 text-gray-500 text-xl"
            >
              ✕
            </button>

            {/* TABS */}
            <div className="flex justify-center gap-6 mb-6">
              <button
                onClick={() => setTab("login")}
                className={`font-semibold ${
                  tab === "login" ? "text-green-600 border-b-2 border-green-600" : ""
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setTab("register")}
                className={`font-semibold ${
                  tab === "register" ? "text-green-600 border-b-2 border-green-600" : ""
                }`}
              >
                Register
              </button>
            </div>

            {/* CONDITIONAL CONTENT */}
            {tab === "login" ? <LoginForm /> : <RegisterForm />}
          </div>
        </div>
      )}
    </>
  );
}

/* ================= LOGIN FORM ================= */
function LoginForm() {
  return (
    <div className="space-y-4">
        <p className="text-sm text-center text-gray-500">
        Enter your username and password to login.
      </p>
          <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <p className="text-sm text-end text-green-500">
       Forgot Password?
      </p>
      <button className="bg-green-600 text-white w-full py-2 rounded">
        Login
      </button>

      <p className="text-sm text-center text-gray-500">
        Or login with
      </p>
      <button className="bg-white-600 border border-gray-300 text-black w-full py-2 rounded">
       Login with Google
      </button>
      <button className="bg-white-600 border border-gray-300 text-black w-full py-2 rounded">
        Login with Facebook
      </button>
    </div>
  );
}

/* ================= REGISTER FORM ================= */
function RegisterForm() {
  return (
    <div className="space-y-4">
        <p className="text-sm text-center text-gray-500">
        Enter your username and password to register.
      </p>
          <input
              type="name"
              placeholder="Name"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
              type="password"
              placeholder="Password"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
              type="conform password"
              placeholder="Conform Password"
              className="w-full p-2 border border-gray-300 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button className="bg-green-600 text-white w-full py-2 rounded">
              Register
          </button>
            <p className="text-sm text-center text-gray-500">
        Or register with
      </p>
      <button className="bg-white-600 border border-gray-300 text-black w-full py-2 rounded">
       Register with Google
      </button>
      <button className="bg-white-600 border border-gray-300 text-black w-full py-2 rounded">
        Register with Facebook
      </button>
    </div>
  );
}