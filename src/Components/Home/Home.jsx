import React, { useState, useEffect } from "react";
import Navber from "../Navber/Navber";
import Banner from "../Banner/Banner";
import Product from "../Products/Product";
import Cart from "../Cart/cart";

import OrderSummary from "../OrderSummary/OrderSummary";
import OrderPlace from "../OrderPlace/OrderPlace";
import Wishlist from './../Wishlist/Wishlist';
import Footer from "../Footer/Footer";
import Subscribe from "../Subscribe/Subscribe";





const Home = () => {
  const [searchTerm, setsearchTerm] = useState("");

  const [isScrolled, setIsScrolled] = useState(false);

  const [activePanel, setActivePanel] = useState(null);

  const [orderSummary,setOrderSummary]=useState(false);

  const [orderPlaced,setOrderPlaced ]=useState(false);

  const [wishlist,setWishlist ]=useState ([]);
  

  const [cart,setCart] = useState ([]);

 
  const subtotal=cart.reduce((acc,item)=>acc + item.price * item.quantity,0);
  const totalItems=cart.reduce((acc,item)=>acc + item.quantity,0);
   const shippingFee = totalItems*2;
    const orderTotal = subtotal+shippingFee;





  useEffect(() => {
    const changeNavber = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", changeNavber);
  }, []);



useEffect(()=>{
    localStorage.setItem('cart', JSON.stringify(cart));
}, [cart])





  const handleScroll = () => {
    const section = document.getElementById("product-section");

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePanel = (tabName) => {
    setActivePanel((prev) => (prev === tabName ? null : tabName));
  };

  const handleclose = ()=> setActivePanel (null) ;


  const removeItem=(product) =>{

     setCart(cart.filter(item=> item.id !== product.id ))
  }


const quantityIncrement = (product) =>{

  setCart(cart.map(item =>
    item.id === product.id ?
    {...item, quantity: item.quantity + 1} : item
  ))

}





const quantityDecrement = (product) =>{

  setCart(cart.map(item =>
    item.id === product.id  && item.quantity >1  ?
    {...item, quantity: item.quantity - 1} : item
  ))

}




const  addToCart =(product)=>{


const alreadyAdded = cart.find(item=> item.id===
product.id);
if(alreadyAdded){
alert('Item is already in the cart') 

return;
}

  setCart ([...cart,{...product,quantity: 1}]);

}



const addToWishlist = (product) =>{
   const isInWishlist =wishlist.some (item=>item.id === product.id );
    

       if(isInWishlist){
    setWishlist(wishlist.filter(item => item.id !== product.id))
}
else{
    const addedDate =new Date().toLocaleDateString('en-GB');
    setWishlist([...wishlist, {...product ,addedDate}])
}


}




 const clearWishlist= ()=>{
       setWishlist ([]);
 }




  return (
    <div>
       
            




      <Navber
        handleScroll={handleScroll}
        setsearchTerm={setsearchTerm}
        isScrolled={isScrolled}
        handlePanel={handlePanel}
        totalItems={totalItems}
        wishlist={wishlist}
      />


           
          


      <Banner />
      <Product 
      searchTerm={searchTerm}
       addToCart={ addToCart}
       addToWishlist={addToWishlist}
       wishlist={wishlist}

       />

      <Cart 
      activePanel={activePanel}
          handleclose={handleclose}
          cart={cart}
          
        removeItem={removeItem}
        quantityIncrement={quantityIncrement}
        quantityDecrement={quantityDecrement}
        subtotal={subtotal}
        shippingFee={shippingFee}
        orderTotal={orderTotal}
        setOrderSummary={setOrderSummary}
      
      />

      <Wishlist 
      
            activePanel={activePanel}
            handleclose={handleclose}
            wishlist={wishlist}
            addToCart={addToCart}
            clearWishlist={clearWishlist}
      />

          { orderSummary &&
          <OrderSummary
          cart={cart}
           subtotal={subtotal}
        shippingFee={shippingFee}
        orderTotal={orderTotal}
        setOrderPlaced ={setOrderPlaced}
         setOrderSummary={setOrderSummary}
         setCart={setCart}
         
          />

          }

            


            {
              orderPlaced && 
               <OrderPlace
               
                setOrderPlaced ={setOrderPlaced}
               />



            }
              <Subscribe/>
              

              <Footer/>


    </div>
  );
};

export default Home;
