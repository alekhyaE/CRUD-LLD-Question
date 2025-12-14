import { useState } from "react";

const CreateForm =({handleAdd}) =>{
    //check about personalMgrid
    const [content,setContent]=useState({firstName:'',lastName:'',email	:'',phoneNumber	:'',loyaltyPoints:0,numberOfPurchases:0});

    const handleChange= (e)=>{
        setContent({...content,[e.target.name]:e.target.value})
    }
    const createUser =(e)=>{
        e.preventDefault()
        if(!content.firstName || !content.lastName || !content.email){
            return;
        }
        handleAdd(content);
        setContent({firstName:'',lastName:'',email	:'',phoneNumber	:'',loyaltyPoints:0,numberOfPurchases:0})
    }

    return(
        <div>
            <form onSubmit={createUser}>
                <input type="text" name="firstName" value={content.firstName} onChange={(e)=>handleChange(e)}/>
                <input type="text" name="lastName" value={content.lastName} onChange={(e)=>handleChange(e)}/>
                <input type="text" name="email" value={content.email} onChange={(e)=>handleChange(e)}/>
                <input type="text" name="phoneNumber" value={content.phoneNumber} onChange={(e)=>handleChange(e)}/>

                <button>submit</button>
             </form>   
        </div>
    )
} 

export default CreateForm;
