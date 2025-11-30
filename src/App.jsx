import './App.css'
import { Link, Outlet } from 'react-router'

function App() {

  return (
    <>
    <header>
      <h1>GetStuff.com</h1>
      <nav>
        <Link to={"/"}>Home</Link>
        <Link to={"shop"}>Browse All Products</Link>
        <Link to={"cart"}>Cart</Link>
      </nav>
    </header>
    <main>
      <Outlet/>
    </main>
    </>
  )
}

export default App