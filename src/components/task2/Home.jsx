import { Link } from "react-router-dom";
import LocationInfo from "./LocationInfo";
export default function Home(){

    return(
        <>
        <nav>
            <Link to='/'>Home</Link>
            <Link to='/products'>Products</Link>
            <Link to='/contacts'>Contacts</Link>
        </nav>
        <LocationInfo/>
        </>
    )
}