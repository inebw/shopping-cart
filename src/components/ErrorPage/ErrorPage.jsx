import { Link } from "react-router"
import classes from "./ErrorPage.module.css"
import errorJpeg from "./../../assets/error.jpg"

export default function ErrorPage() {
    return (
        <div className={classes.container}>
            <img className={classes.img} src={errorJpeg} alt="" />
            <h2 className={classes.title}>Not a valid page</h2>
            <button className={classes.homeButton}><Link to={"/"}>Go Back to Home Page</Link></button>
        </div>
    )
}