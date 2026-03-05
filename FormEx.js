import React from "react";
class FormEx extends React.Component
{
    getName=()=>
    {
        const  name="xyz";
        alert("name="+name);

    }
    render()
    {
        return(
    <>
    <from>
        Enter Name:<input type="text" name="uname"/><br></br>
        <button type="submit" onClick={this.getName}>click</button>
    </from>

    </>
        )
    }
}
export default FormEx;