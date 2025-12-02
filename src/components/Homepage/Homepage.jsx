import { Link } from "react-router"

export default function Homepage() {
    return(
        <div>
            <h1>Welcome to GetStuff.com!</h1>
            <p>GetStuff.com is your one-stop destination for all things shopping. Whether you’re after the latest gadgets, stylish apparel, or home essentials, we've got it all. Enjoy fast shipping, easy returns, and great deals on top brands. Find what you need, when you need it, at GetStuff.com!"</p>
            <button><Link to="shop">Start Shopping</Link></button>
        </div>
    )
}