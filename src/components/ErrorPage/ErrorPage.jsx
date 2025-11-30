import { Link } from "react-router"

export default function ErrorPage() {
    return (
        <div>
            <h2>Not a valid page</h2>
            <button><Link to={"/"}>Go Back to Home Page</Link></button>
        </div>
    )
}