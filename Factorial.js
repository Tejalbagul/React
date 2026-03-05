import react from "react";
class Factorial extends react .Component
{
    state={
        num: '',
        factorial:null
    }
    calculatefact =()=>
    {
       let f=1 
       for(let i=1;i<=this.state.num;i++)
        {
            f=f*i
        } 
        this.setState({fact:f})
    }
    render()
    {
        return(
            <>
            Enter Factorial <input type="text" value={this.state.num}
            onChange={(e)=>{this.setState({num:e.target.value})}}/>
            <br></br>
            <button type="sumbit" onClick={this.calculatefact}>click</button>
            <h1>Factorial= {this.state.fact}</h1>
                    </>
            
        )
        
    }
}
export default Factorial;