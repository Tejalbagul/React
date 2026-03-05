import { useEffect, useState } from "react";

function CountExample(){
    const [count ,setcount]=useState(0);
    useEffect(()=>{
        console.log=`your like ${count} time`;
    });
    return(
        <>    
            <h1>you click {count} time </h1>
        <button onClick={()=> setcount(count+1)}> click</button>
        </>
    )
}
export default CountExample;