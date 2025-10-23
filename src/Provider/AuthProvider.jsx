import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut ,updateProfile} from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';


const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null)
    const [game,setGame]=useState(null)
    const [loading,setLoading]=useState(true)
    console.log(game)


 const updateUser=(userData)=>{
    setLoading(false)
    return updateProfile (auth.currentUser,userData)
 }



// Load data form public folder 
useEffect(()=>{
     fetch("/game.json").then(res=>res.json()).then(response=>{

        setGame(response)
        setLoading(false)
    })
     
},[])











    const userRegister=(email,password)=>{
        setLoading(false)
        return createUserWithEmailAndPassword (auth,email,password)
    }
    const logIn=(email,password)=>{
        setLoading(false)
        return signInWithEmailAndPassword(auth,email,password)
    }
    const sigOut=()=>{
        setLoading(false)
        return signOut(auth)
    }





useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false)
    });

    return ()=>{
        unsubscribe ();
    }
},[])











 const userInfo = {
   userRegister,
   user,
   setUser,
   logIn,
   sigOut,
   updateUser,
   game,
   loading,
 };


    return <AuthContext value={userInfo}>
        {children}
    </AuthContext>      
    
};

export default AuthProvider;