import { useEffect,useState } from "react";
const useOnlineStatus =() =>{

    const [onlineStatus,setOnlineStatus]= useState(true);
    // try to check if online

    useEffect(()=>{
window.addEventListener("offline",()=>{
setOnlineStatus(false)
console.log("online")
})
window.addEventListener("online",()=>{
    setOnlineStatus(true)
    console.log("offline")
})
    },[])
    // boolean value
    return onlineStatus;
    
}

export default useOnlineStatus;