import { useNavigate } from "react-router";
import classes from "./HomeIcon.module.css";

function HomeIcon(props) {
    const navigate = useNavigate();
  return (
    <button title="Browse All Products" className={classes.home} onClick={() => navigate('/shop')}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
        <path fill="#e9c46a" d="M12 18H6v-4h6m9 0v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6m0-10H4v2h16V4z" />
      </svg>
    </button>
  );
}

export default HomeIcon;
