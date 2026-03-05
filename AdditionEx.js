import React from "react";
class AdditionEx extends React.Component{
    state={
        num1:'',
        num2:'',
        sum:0
    }
    add=()=>{
        this.setState({sum:parseInt(this.state.num1)+parseInt(this.state.num2)})
    }
    render()
    {
        return(
            <>
           Enter 1st Number <input type="text" name="num1"
            value={this.state.num1}
            onChange={(e)=> this.setState({num1:e.target.value})}/>
            <br></br>
            <br></br>
             Enter 2nd Number <input type="text" name="num2"
            value={this.state.num2}
            onChange={(e)=> this.setState({num2:e.target.value})}/>
            <br></br>
            <br></br>
            <button type="submit"onClick={this.add}>add</button>
            <br></br>
            <h1>Sum {this.state.sum}</h1>

            
            </>
        )
    }

}
export default AdditionEx;