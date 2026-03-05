import React from "react";
class SimpleEx extends React.Component{
    show(){
        const{a,b}=this.props
        console.log("sum="+(a+b))

    }
    render()
    {
        return(
            <>
            <button type="submit" onClick={this.show.bind(this)}>click</button>
            </>
        )
    } 
}
export default SimpleEx;


