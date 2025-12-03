import { useParams } from "react-router";
import classes from "./Product.module.css";
import useFetchData from "../../useFetchProduct";

export default function Product() {
  const { id } = useParams();
  const { loading, data, error } = useFetchData(id);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div>
      <h2>{data.name}</h2>
      <img className={classes.img} src={data.image} alt={data.ame} />
      <p>{data.description}</p>
      <p>{data.price}</p>
      <p>Rating: {data.rating.rate}</p>
      <p>Count: {data.rating.count}</p>
    </div>
  );
}
