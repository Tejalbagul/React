import { useState } from "react";

function Add1(){
const [num1,setnum1]=useState();
const[num2,setnum2]=useState();
const[sum,setsum]=useState();

const CalculateSum=()=>{
    let s=parseInt(num1)+parseInt(num2)
    setsum(s)
}
return(
    <>
    Enter First Number:
    <input type="text" value={num1} 
    onChange={(e)=>setnum1(e.target.value)}
    />
    <br></br>
    Enter Second Number:
    <input type="text" value={num2}
    onChange={(e)=>setnum2(e.target.value)}
/>
<br></br>
<button type="submit" onClick={CalculateSum}>ADD</button>
<h1>sum={sum}</h1>
    </>
)
}
export default Add1;