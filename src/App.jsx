import classes from "./App.module.css"
import { Outlet, useNavigate } from "react-router";
import { useState } from "react";
import CartIcon from "./components/CartIcon/CartIcon";
import HomeIcon from "./components/HomeIcon/HomeIcon";
import useLocalStorage from "./useLocalStorage";

function App() {
  const [cartContains, setCartContains] = useLocalStorage('local-cart-items', {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
    10: 0,
    11: 0,
    12: 0,
    13: 0,
    14: 0,
    15: 0,
    16: 0,
    17: 0,
    18: 0,
    19: 0,
    20: 0,
  });

  const navigate = useNavigate();


  let cartItems = 0;
  Object.values(cartContains).forEach((value) => {
    if (value > 0) cartItems += 1;
  });

  return (
    <div className={classes.main}>
      <header className={classes.header}>
        <button title="Home" className={classes.homeButton} onClick={() => navigate('/')}>
          <h1>GetStuff.com</h1>
        </button>
        <div className={classes.nav}>
          <HomeIcon/>
          <CartIcon cartItems={cartItems}/>
        </div>
      </header>
      <main>
        <Outlet context={[cartContains, setCartContains]} />
      </main>
    </div>
  );
}

export default App;
