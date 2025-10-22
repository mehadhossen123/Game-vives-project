import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut ,updateProfile} from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';


const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null)
    const [game,setGame]=useState(null)
    console.log(game)


 const updateUser=(userData)=>{
    return updateProfile (auth.currentUser,userData)
 }



// Load data form public folder 
useEffect(()=>{
     fetch("/game.json").then(res=>res.json()).then(response=>{
        setGame(response)
    })
     
},[])











    const userRegister=(email,password)=>{
        return createUserWithEmailAndPassword (auth,email,password)
    }
    const logIn=(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password)
    }
    const sigOut=()=>{
        return signOut(auth)
    }





useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return ()=>{
        unsubscribe ();
    }
},[])

console.log(user);









 const userInfo = {
   userRegister,
   user,
   setUser,
   logIn,
   sigOut,
   updateUser,
   game,
 };


    return <AuthContext value={userInfo}>
        {children}
    </AuthContext>      
    
};

export default AuthProvider;