import EditForm from "./EditForm";

const CustomersList = ({customers,managerData,updateUser,editIndex,setEditIndex}) =>{

    
    return(
        <div>
            {
                customers.map((customer,index)=>(
                    <div>
                   {index!==editIndex ?
                    (
                     <article>
                    <span onClick={()=>setEditIndex(index)}>edit</span>
                    
                    {console.log(editIndex)}
                    <div>{customer.firstName+' '+ customer.lastName}</div>
                    <div>loyaltyPoints: {customer.loyaltyPoints}</div>
                    <div>numberOfPurchases : {customer.numberOfPurchases}</div>
                    
                    {customer.phoneNumber && <div>phoneNumber: {customer.phoneNumber}</div>}
                    <div>{managerData[customer.personalManagerId]}</div>
                    <span>----------------------------------------</span>
                    </article>
                    )
                   
                    :(<EditForm customer={customer} updateUser={updateUser} editIndex={editIndex} setEditIndex={setEditIndex}/>)
                }
                    </div>
                ))
            }
        </div>
    )
}

export default CustomersList;
