import React, { Component } from "react";
class Myclasscomp extends Component{
    constructor(props){
        super(props);
        this.state={count:0};
        console.log('constructor');
    }
    componentDidMount(){
        console.log('component Mounted');
    }
    componentDidUpdate(){
        console.log('component Updated');
    }
    componentWillUnmount(){
        console.log('component Will Unmount');
    }
    render(){
        return(
            <>
            <h1>{this.state.count}</h1>
            <button onClick={()=> this.setState({count:this.state.count + 1})}>Increment </button>
            </>
        );
    }
    }
    export default Myclasscomp;
