import { Link } from "react-router-dom";
import LocationInfo from "./LocationInfo";
export default function Products2(){

    return(
        <>
        <nav>
            <Link to='/'>Home</Link>
            <Link to='/products'>Products</Link>
            <Link to='/contacts'>Contacts</Link>
            <Link
        to="/products?category=phones#popular"
        state={{ message: "Привіт зі сторінки товарів!" }}
      >
        Перейти з параметрами
      </Link>
        </nav>
        <LocationInfo/>
        </>
    )
}