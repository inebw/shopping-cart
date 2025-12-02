import classes from "./Prod-card.module.css"
import { useNavigate } from "react-router"

export default function ProdCard({id, name, price, imgURL, rating, }) {
    const navigate = useNavigate();
    const clickhandler = () => {
        navigate(`/product/${id}`)
    }
    return (
        <div onClick={clickhandler} data-testid='prod-card'>
            <h2>{name}</h2>
            <img className={classes.img} src={imgURL} alt={name} />
            <p>{price}</p>
            <p>Rating: {rating.rate}</p>
            <p>Count: {rating.count}</p>
        </div>
    )
}