import Logo from "../../assets/logo.png";
import { IoIosSearch } from "react-icons/io";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import Wishlist from "../Wishlist/Wishlist";
import React, { useState, useEffect } from 'react';

const Navber = ({
  handleScroll,
  setsearchTerm,
  isScrolled,
  handlePanel,
  totalItems,
  wishlist
}) => {



const [showModal, setShowModal] = useState(false);
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [isSignedIn, setIsSignedIn] = useState(false);
const [userEmail, setUserEmail] = useState('');


// Check localStorage on mount
useEffect(() => {
const data = localStorage.getItem('authUser');
if (data) {
const user = JSON.parse(data);
setIsSignedIn(true);
setUserEmail(user.email);
}
}, []);


// Simple client-side "sign in" (mock)
function handleSignIn(e) {
e.preventDefault();
setError('');


// Basic validation
if (!email) return setError('Email is required.');
if (!password) return setError('Password is required.');
if (!/^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(email)) return setError('Invalid email format.');


// Mock authentication - replace with real API call
const user = { email, token: 'fake-jwt-token-123' };
localStorage.setItem('authUser', JSON.stringify(user));
setIsSignedIn(true);
setUserEmail(email);
setEmail('');
setPassword('');
setShowModal(false);
}


function handleSignOut() {
localStorage.removeItem('authUser');
setIsSignedIn(false);
setUserEmail('');
}



  return (
    <header
      className={`bg-white fixed top-0 left-0 right-0 z-30 ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <nav className=" max-w-[1300px] px-12 mx-auto h-[14vh] flex items-center justify-between">
        <a href="#" className="flex w-15 h-15 bg-zinc-300 rounded-full p-2">
          <img src={Logo} className="w-full h-full object-contain" />
          
        </a>










<div>


    <nav className="bg-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="text-xl font-bold">BOOKLET</div>
            <div className="hidden md:flex ml-6 space-x-4">
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
              <a href="#" className="px-3 py-2 rounded-md text-sm font-medium"></a>
             
              
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {isSignedIn ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm">{userEmail}</span>
                <button
                  onClick={handleSignOut}
                  className="px-3 py-1 rounded-md border text-sm hover:bg-gray-100"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setShowModal(true)}
                  className="px-4 py-3 rounded-md bg-blue-600 text-white text-sm  hover:bg-blue-700"
                >
                  Sign in
                </button>
              </>
            )}

            {/* Mobile menu button (optional) */}
            <div className="md:hidden">
              <button className="p-2 rounded-md">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sign-in Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-4">
            <div className="px-6 py-4 border-b flex justify-between items-center">
              <h3 className="font-semibold text-lg">Sign in</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-600">✕</button>
            </div>

            <form className="p-6" onSubmit={handleSignIn}>
              {error && <div className="mb-4 text-sm text-red-600">{error}</div>}

              <label className="block mb-2 text-sm">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-md px-3 py-2 mb-4"
                placeholder="you@example.com"
              />

              <label className="block mb-2 text-sm">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-md px-3 py-2 mb-4"
                placeholder="password"
              />

              <div className="flex justify-end">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 mr-2 rounded-md border">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-md bg-blue-600 text-white">Sign in</button>
              </div>
            </form>

            
          </div>
        </div>
      )}
    </nav>
  






  
</div>








            
        <div className="flex items-center gap-5">
          <div className="flex p-1 rounded-full border-2 border-blue-600">
            <input
              type="text"
              name="search"
              id="search"
              placeholder="Search...."
              autoComplete="off"
              className="h-[5vh] pl-4 flex-1 focus:outline-none"
              onFocus={handleScroll}
              onChange={(e) => setsearchTerm(e.target.value)}
            />

            <button className=" flex justify-center items-center  w-10 h-10 rounded-full bg-blue-600 text-white text-xl">
              <IoIosSearch />
            </button>
          </div>

          <button
            className="text-[1.7rem] text-zinc-800 relative cursor-pointer"
            onClick={() => handlePanel("wishlist")}
          >
            <GoHeartFill />
          {

              wishlist.length >0 &&
               <span className=" flex justify-center items-center   bg-red-600 text-white  w-5 h-5 rounded-full text-[14px] absolute top-4 right-3 border-2 border-white">
              {wishlist.length}
            </span>

          }
          </button>
          <button
            className="text-[1.7rem] text-zinc-800 relative cursor-pointer"
            onClick={() => handlePanel("cart")}
          >
            <HiShoppingBag />
            {totalItems > 0 && (
              <span className=" flex justify-center items-center   bg-red-600 text-white  w-5 h-5 rounded-full text-[14px] absolute top-4 right-4 border-2 border-white">
                {" "}
                {totalItems}
              </span>
            )}
          </button>








   






        </div>
      </nav>
    </header>
  );
};

export default Navber;
