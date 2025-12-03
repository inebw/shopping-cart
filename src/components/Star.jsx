import HalfStar from "../assets/HalfStar";
import FullStar from "../assets/FullStar";
import classes from "./Star.module.css"

export default function Star({rating}) {
    const totalFullStars = parseInt(rating.rate)
    const halfStar = rating.rate - totalFullStars > 0.5;

    const fullStars = []

    for(let i = 0; i < totalFullStars; i += 1) fullStars.push(<FullStar key={i} className={classes.star}/>)

    return (
        <div className={classes.starBox}>
            {fullStars}
            {halfStar && <HalfStar className={classes.star}/>}
            {`(${rating.count})`}
        </div>
    )
}