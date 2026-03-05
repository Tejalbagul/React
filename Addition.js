function Addition()
{
    let a=10, b=20 , sum=0
    function Add1()
    {
        sum= a+b;
        alert("sum="+sum)
    }
    return(
        <>
        <button type="submit" onClick={Add1}>click</button>
        </>
    )

}
export default Addition;