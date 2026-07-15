import { SignOutButton, useAuth } from '@clerk/react'
import { FaSignInAlt } from "react-icons/fa";
import { Navigate } from "react-router-dom";

const HostHome = () => {
    
     const {isSignedIn} = useAuth();
      const navigationButton=
    "text-xl font-semibold hover:underline text-black flex flex-col items-center ";
   if (!isSignedIn) {
    return <Navigate to="/host" replace />;
  }
  return (
   
  <div>
        {isSignedIn?
        <SignOutButton redirectUrl="/host">
        
        <button className= {navigationButton}> <FaSignInAlt />Sign Out</button>
        </SignOutButton>
        :null}
        <h1>HostHome</h1>

      


    </div>
   
  )
}

export default HostHome