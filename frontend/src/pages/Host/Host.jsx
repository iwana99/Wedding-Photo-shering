
import { useAuth,SignInButton} from '@clerk/react'
import { FaSignInAlt } from "react-icons/fa";


import { Navigate } from "react-router-dom";

const Host = () => {
      const {isSignedIn} = useAuth();
      const navigationButton=
    "text-xl font-semibold hover:underline text-black flex flex-col items-center ";
  
      if (isSignedIn) {
    return <Navigate to="/hostHome" replace />;
  }
  return (
    <>
   
        <SignInButton >
          <button className= {navigationButton}> <FaSignInAlt />Sign In</button>
          </SignInButton>
   
    </>
  )
}

export default Host