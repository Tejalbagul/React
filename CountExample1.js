import { useEffect, useState } from "react";

function CountExample1(){
    const [Count ,setCount]=useState(0);
    const useDocumentTitle=console=>{
         useEffect(()=>{
            console.log(useDocumentTitle);
            
         }

         )
    }
   
    const incrementCount=()=>setCount(Count+1);
    useDocumentTitle(`You Clicked ${Count} Times`);
    return(
        <>    
            <h1>you click {Count} time </h1>
        <button onClick={incrementCount}> click</button>
        </>
    );
}

export default CountExample1;