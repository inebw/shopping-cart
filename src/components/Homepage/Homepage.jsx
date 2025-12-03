import { useNavigate } from "react-router"
import classes from "./Homepage.module.css"

export default function Homepage() {
    const navigate = useNavigate()
    return(
        <div className={classes.container}>
            <h2 className={classes.title}>Welcome to GetStuff.com!</h2>
            <p className={classes.description}>GetStuff.com is your one-stop destination for all things shopping. Whether you’re after the latest gadgets, stylish apparel, or home essentials, we've got it all. Enjoy fast shipping, easy returns, and great deals on top brands. Find what you need, when you need it, at GetStuff.com!"</p>
            <button onClick={() => navigate('/shop')} className={classes.shopButton}>Start Shopping</button>
        </div>
    )
}