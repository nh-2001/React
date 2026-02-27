import { useContext, useState } from "react";
import "../Header/Header.css"
import Cart from "../Cart/Cart";
import AddToCartContext from "../../assets/context/AddToCartContext";
export default function Header() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const {cartItems, setCartItems} = useContext(AddToCartContext);

    const handleCardIconClick = (event) => {
        event.preventDefault(); 
        setIsCartOpen(true);  
    };

    const handleClosePopup = (event) => {
        setIsCartOpen(false);  
    };

    const totalItems = cartItems.reduce((sum, item) => sum + item.count, 0)

    return (
        <>
            <header>
                <div className="header-container">
                    <div className="logo">FoodApp</div>
                    <nav className="cart-icon">
                        <a href="#" onClick={handleCardIconClick} >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
                                <path d="M7 4h-2l-1 2h-2v2h2l3.6 7.59-1.35 2.44c-.16.28-.25.61-.25.97 0 1.1.9 2 2 2h12v-2h-12l1.1-2h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1h-14zm0 18c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                            </svg>
                        </a>
                        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                    </nav>
                </div>
            </header>

            { isCartOpen && <Cart onClose = { handleClosePopup } />}
        </>

    )
}