import { useState } from "react";
import AddToCartContext from "./AddToCartContext";

export default function AddToCardContextProvider ({children}) {

    const [cartItems, setCartItems] = useState([]);

    return (
        <AddToCartContext.Provider value={{cartItems, setCartItems}}>
            {children}
        </AddToCartContext.Provider>
    )
}