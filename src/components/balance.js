
// /*Simple if else condition*/
// function Balance(props){
    
//         if(props.amount>0)
//             return <p>You owe {props.amount}</p>
//         else 
//             return <p>You owe nothing</p>        
    
// }

// /*Ternary condition*/
// function Balance(props){
//     return (
//         <>
//             {
//             props.amount>0?<p>You owe {props.amount}</p>:<p>You owe nothing</p>
//             }
//         </>
//     )
    
// }

/*Logical && condition*/
function Balance(props){
    return (
        <>
            {
            props.amount>0 && <p>You owe {props.amount}</p>
            }
        </>
    )
    
}

export default Balance;