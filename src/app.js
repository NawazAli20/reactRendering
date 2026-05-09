import Balance from "./components/balance";

function Greetings(props){
    
    function greet(e,greetName){
        alert(`${greetName}, ${props.name} from ${e.target.id} button`)
    }
    return(
        <>
            {/* <button onClick={greet}>Hello</button> */}
            <button id="hello" onClick={(e)=>greet(e,"Hello")}>Hello</button>
            &nbsp;
            <button id="hey" onClick={(e)=>greet(e,"Hey")}>Hey</button>
        </>
    )
}

function App(){
    return(
        <>
            <h1>Welcome to React!</h1>
            <Balance amount={20.9}/>
            <Greetings name="Nawaz"/>
        </>
    )

}
export default App;