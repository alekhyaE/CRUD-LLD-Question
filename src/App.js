import { useEffect, useState } from 'react';
import './App.css';
import CreateForm from './createForm';
import CustomersList from './CustomersList';
function App() {

    const [managerData,setManagerData]= useState({});
    const [customers,setCustomers]=useState([]);
    const [editIndex,setEditIndex]=useState(null)

    const handleAdd= (data)=>{
        setCustomers([...customers,data])
    }

    const updateUser= (updatedData,index) =>{
        const newCustomers=[...customers]
        newCustomers[index]=updatedData;
        setCustomers(newCustomers);

    }
    
    const fetchCustomers = async() =>{
        const data= await fetch("https://api-regional.codesignalcontent.com/crm-system-1/customers");
        const json = await data.json();
       
        setCustomers(json)
        const mgrObj={};

        const managerData= json.map(async(user)=>{
            const mgrData= await fetch(`https://api-regional.codesignalcontent.com/crm-system-1/managers/${user.personalManagerId}`);
            if(mgrData.ok){
            const jsonMgr= await mgrData.json();
            return jsonMgr;
            }
        })
       const managerValue= await Promise.all(managerData);
   
       managerValue.map((user)=>{
           if(user){
               //user can be undefined
         mgrObj[user.id]= user.firstName+ ' '+user.lastName;
           }
       });
       setManagerData(mgrObj)
    }

    useEffect(()=>{
        fetchCustomers();
    },[])

  return (
    <div className="App">
        <CustomersList customers={customers} managerData={managerData} updateUser={updateUser} editIndex={editIndex} setEditIndex={setEditIndex}/>
        <CreateForm handleAdd={handleAdd}/>
    </div>
  );
}

export default App;
