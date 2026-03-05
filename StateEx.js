import React from "react";
class StateEx extends React.Component{
    state={
        name:''
    }
    render()
    {
        return(
            <>
            <input type="text" name="uname"
            value={this.state.name}
            onChange={(e)=> this.setState({name:e.target.value})}/>
            <h1>Hello {this.state.name}</h1>

            
            </>
        )
    }

}
export default StateEx;