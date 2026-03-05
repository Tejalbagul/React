import { useState } from "react";

function CountApp(){
    const [count ,setcount]=useState(0);
    return(
        <>
        <button onClick={(CountApp)=> setcount(count+1)}></button>
        <h1>you click {count} time </h1>
        </>
    )
}
export default CountApp;