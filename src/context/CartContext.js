import { createContext } from "react";



const CartContext = createContext({

  cartTotal: 0,

  setCartTotal: () => {}

});



export default CartContext;