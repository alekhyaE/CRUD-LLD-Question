import { useState } from "react";

const EditForm= ({customer,updateUser,editIndex,setEditIndex}) =>{
    const [form,setForm]=useState(customer);
    const submitUser =(e) =>{
        e.preventDefault()
        updateUser(form,editIndex);
        setEditIndex(null)
    }
    const handleChange = (e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }
    const handleCancel = (e)=>{
       setEditIndex(null)
    }
    return(
       
            <form onSubmit={submitUser}>
                <input type="text" name="firstName" value={form.firstName} onChange={(e)=>handleChange(e)}/>
                <input type="text" name="lastName" value={form.lastName} onChange={(e)=>handleChange(e)}/>
                <input type="text" name="email" value={form.email} onChange={(e)=>handleChange(e)}/>
                <input type="text" name="phoneNumber" value={form.phoneNumber} onChange={(e)=>handleChange(e)}/>

                <button>submit</button>
                <button onClick={handleCancel}> Cancel</button>
             </form>   
        
    )
}
export default EditForm;
