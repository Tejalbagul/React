import { useState } from "react";

function palindrome()
{
    const [num,setnum]=useState();
    const [rev,setrev]=useState();

    const Reverse=()=>{
        let n=parseInt(num)
        let temp=n
        let r=0
        while(n>0)
        {
            let rem=n%10
            r=r*10+rem
            n=parseInt(n/10)
        }
        if(r==temp)
        {
            alert("number is palindrome")
        }
        else{
            alert("number in not palindrome")
        }

        setrev(r)
    }
    return(
        <>
        Enter  the Number:<input type="text" value={num} onChange={(e)=>setnum (e.target.value)}></input>
<button type="submit" onClick={Reverse}>Click</button>
<h1>Reverse={rev}</h1>
        </>
    )
}
export default palindrome;