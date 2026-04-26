'use client'
import { SignOutButton } from "@clerk/nextjs"
import { toast } from "sonner"
import { Button } from "../ui/button"

function SignOutLink() {
    const handleSignOut = () => {
        toast('You have been signed out')
    }
    return (
        <SignOutButton>
            <Button className="w-full" variant='destructive' onClick={handleSignOut}>Log Out</Button>
        </SignOutButton>
    )
}

export default SignOutLink