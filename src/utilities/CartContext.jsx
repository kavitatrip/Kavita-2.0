import { createContext, useState } from "react";

export const CartItems = createContext();


export const CartProvider = ({children}) => {
    const [itemsCount, setItemsCount] = useState(0);

    const handleCartCounts = () => {
        setItemsCount((item) => item + 1);
    };

    return (
        <CartItems.Provider value={{itemsCount, handleCartCounts}}>
            {children}
        </CartItems.Provider>
    )
};