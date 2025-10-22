import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut ,updateProfile} from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';


const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null)


 const updateUser=(userData)=>{
    return updateProfile (auth.currentUser,userData)
 }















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
 };


    return <AuthContext value={userInfo}>
        {children}
    </AuthContext>      
    
};

export default AuthProvider;