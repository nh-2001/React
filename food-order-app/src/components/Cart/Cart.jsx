import { useContext } from "react"
import "../Cart/Cart.css"
import AddToCartContext from "../../assets/context/AddToCartContext"
import Form from "../Form/Form";

export default function Cart({ onClose }) {

    const { cartItems, setCartItems } = useContext(AddToCartContext);

    const handleIncreaseItemClick = (id) => {
        setCartItems((prevCartItems) => (
            prevCartItems.map(item => item.id === id ? { ...item, count: item.count + 1 } : item)
        ))
    }

    const handleDecreaseItemClick = (id) => {
        setCartItems((prevCartItems) => (
            prevCartItems.map(item => item.id === id ? { ...item, count: item.count - 1 } : item).filter(item => item.count > 0)
        ))
    }

    return (
        <>
            <div id="cartModal" className="modal">
                <div className="modal-content">
                    <div className="header">
                        <h1>Cart</h1>
                        <span onClick={onClose} className="close">&times;</span>
                    </div>
                    <hr />

                    <div className="fooditem-container">
                        {cartItems.length == 0 && <p className="emplycart-message">No items added to cart</p>}
                        {cartItems.map((cartItem) => (
                            <ul key={cartItem.id} className="cart-items">
                                <ul className="cart-items">
                                    <li className="cart-card">
                                        <div className="item-name"><span>{cartItem.title}</span></div>
                                        <div className="item-quantity">
                                            <button className="qty-btn" onClick={() => handleDecreaseItemClick(cartItem.id)}>-</button>
                                            <span className="qty" >{cartItem.count}</span>
                                            <button className="qty-btn" onClick={() => handleIncreaseItemClick(cartItem.id)}>+</button>
                                        </div>
                                    </li>
                                </ul>
                            </ul>
                        ))}
                    </div>
                    
                    <button className="checkout-button">Checkout</button>
                    {/* <Form/> */}
                </div>
            </div>
        </>
    )
}