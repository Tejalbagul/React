import React from "react";
class Radius extends React.Component{
    state={
        radius:'',
        area:null
    }
    calculateArea=()=>{
        const area=3.14*this.state.radius*this.state.radius
        this.setState({area:area})
    }
    render()
    {
        return(
            <>
          
             Enter Radius: <input type="text" 
            value={this.state.radius}
            onChange={(e)=> this.setState({radius:e.target.value})}/>
            <br></br>
            <button type="submit"onClick={this.calculateArea}>Area</button>
            <br></br>
            <h1>Area {this.state.area}</h1>

            
            </>
        )
    }

}
export default Radius;