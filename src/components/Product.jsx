import { useLocation } from "react-router-dom"

export default function Product(){

    const location = useLocation()
    console.log(window.location.pathname)
    return(
        <>
        <p>{location.pathname}</p>
        </>
    )
}