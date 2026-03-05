import React from "react";
class FormEx1 extends React.Component
{
    getName=(e)=>
    {
        e.preventDefault()
        const  username=e.target.elements.uname.value;
        console.log("name="+username)

    }
    render()
    {
        return(
    <>
    <form onSubmit={this.getName}>
        Enter Name:<input type="text" name="uname"/><br></br>
        <button type="submit" >click</button>
    </form>

    </>
        )
    }
}
export default FormEx1;