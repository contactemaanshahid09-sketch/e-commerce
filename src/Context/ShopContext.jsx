import React, {createContext, useState, useEffect} from "react";
// import all_product from "../Components/Assets/all_product";

export const ShopContext = createContext(null); 

const getDefaultCart = ()=> {
        let cart = {};
        for (let index = 0; index < 300+1; index++) {
            cart[index] = 0;
        }
        return cart;
    }

const ShopContextProvider = (props) => {

    const [all_product, setAll_Product] = useState([]);
    const[cartItems, setCartItems] = useState(getDefaultCart());

    useEffect(()=>{
        fetch('http://localhost:4000/allproducts') //fetch all products
        .then((response)=>response.json()) //get response and pass this through json method
        .then((data)=>{
            console.log("Fetched Products:", data);
            setAll_Product(data)}) //get passed data


        if(localStorage.getItem('auth-token')){     //if auth-token is available in the local storage
            fetch('http://localhost:4000/getcart', {  //fetch all cart data from database
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'auth-token': localStorage.getItem('auth-token'),
                    'Content-Type': 'application/json',
                },
               body: JSON.stringify({}), // send an empty object if no body needed
            }) 
            .then((response)=> response.json())
            .then((data)=> setCartItems(data));

        }

    },[]); //when component is mounted, product loded once that is why ",[]" is used.


    const addToCart = (itemId) =>{
        setCartItems((prev) => ({...prev, [itemId]:prev[itemId]+1 }))
        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/addtocart', {
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    // "Accept": "application/json",
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json',
                },
                body: JSON.stringify({"itemId":itemId}) //body to get itemId
            })
            .then((response)=> response.json())  //to get response
            .then((data)=> console.log(data)); //pass data through promise and display data in console
        }
        // console.log(cartItems);
    }


    const removeFromCart = (itemId) =>{
        setCartItems((prev) => ({...prev, [itemId]:prev[itemId]-1 }))
        if(localStorage.getItem('auth-token')){  //if token is available
            fetch('http://localhost:4000/removefromcart', {
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    // "Accept": "application/json",
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json',
                },
                body: JSON.stringify({"itemId":itemId}) //body to get itemId
            })
            .then((response)=> response.json())  //to get response
            .then((data)=> console.log(data)); //pass data through promise and display data in console
        }
    }
    

//     const getTotalCartAmount = () => {
//   let totalAmount = 0;
//   for (const item in cartItems) {
//     if (cartItems[item] > 0) {
//       const itemInfo = all_product.find(
//         (product) => product._id === Number(item)
//       );
//       if (itemInfo) {
//         totalAmount += itemInfo.new_price * cartItems[item];
    //   } else {
    //     console.warn(` Product with _id ${item} not found`);
    //     continue; // skip missing product
    //   }
//     }
//   }
//   return totalAmount;
// };
 const getTotalCartAmount = () => {
let totalAmount = 0;
for (const itemId in cartItems) {
  if (cartItems[itemId] > 0) {
    let product = all_product.find(p => p._id === itemId || p.id === Number(itemId));
    if (product) {
      totalAmount += product.new_price * cartItems[itemId];
    } else {
      console.warn(`⚠️ Product with ID ${itemId} not found`);
    }
  }
}
return totalAmount;
};






    // const getTotalCartAmount = () => {
    //     let totalAmount = 0;
    //     for(const item in cartItems)
    //     {
    //         if(cartItems[item]>0)
    //         {
    //             let itemInfo = all_product.find((product) => product.id===Number(item))
    //             totalAmount += itemInfo.new_price * cartItems[item];
    //         }
    //     }
    //     return totalAmount; 
    // }

    const getTotalCartItems = () => {
        let totalItem = 0;
        for(const item in cartItems)
        {
            if(cartItems[item]>0)
            {
                totalItem += cartItems[item];
            }
        }
        return totalItem;
    }

    const contextValue = {getTotalCartItems, getTotalCartAmount, all_product, cartItems, addToCart, removeFromCart};

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;