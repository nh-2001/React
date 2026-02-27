import { useContext, useEffect, useState } from "react"
import "../FoodList/FoodList.css"
import AddToCartContext from "../../assets/context/AddToCartContext"
import { getData } from "../../api/api";

export default function FoodList() {

    const [foodList, setFoodList] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getData("/food-item");
            console.log(data)
            setFoodList(data || []);
        };
        fetchProducts();
    }, [])

    const { setCartItems } = useContext(AddToCartContext);

    const handleAddToCart = (foodItem) => {


        setCartItems((prevCartItems) => {
            let itemExists = false;

            const updatedCartItems = prevCartItems.map(item => {
                if (item.id === foodItem.id) {
                    itemExists = true;
                    return { ...item, count: item.count + 1 };
                }
                return item;
            });

            if (!itemExists) {
                return [...prevCartItems, { id: foodItem.id, title: foodItem.title, count: 1 }];
            }

            return updatedCartItems;
        });

    }

    return (
        <>

            <div className="card-container">
                {foodList.map((foodItem) => (
                    <div key={foodItem.id} className="card">
                        <img src={foodItem.imgUrl} alt="Card Image" />
                        <div className="card-content">
                            <h3 className="card-title">{foodItem.title}</h3>
                            <p className="card-text">{foodItem.description}</p>
                            <button onClick={() => handleAddToCart(foodItem)} className="card-button">Add</button>
                        </div>
                    </div>
                ))}
            </div>

        </>
    )
}