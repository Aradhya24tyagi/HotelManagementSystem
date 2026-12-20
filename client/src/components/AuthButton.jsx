import React from 'react';
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton
} from "@clerk/clerk-react";

const AuthButton = () => {
  return (
    <>
      {/* When user is NOT logged in */}
      <SignedOut>
        <SignInButton mode="modal">
          <button 
            className="bg-black text-white px-8 py-2.5 rounded-full ml-4 transition-all duration-500"
          >
            Login
          </button>
        </SignInButton>
      </SignedOut>

      {/* When user IS logged in */}
      <SignedIn>
        <UserButton
          afterSignOutUrl="/"
          userProfileMode="modal"  // opens the full account management
          appearance={{
            elements: {
              avatarBox: "w-9 h-9"
            }
          }}
        />
      </SignedIn>
    </>
  );
};

export default AuthButton;
