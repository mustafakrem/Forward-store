import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { links } from "@/utils/links";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import { LucideAlignRight } from "lucide-react";
import Link from "next/link";
import SignOutLink from "../auth/sign-out-button";
import UserIcon from "@/components/navbar/usericon";



export default function LinksDropdown() {
  return (
    <DropdownMenu>

      <DropdownMenuTrigger asChild>
        <Button variant='outline' className="flex gap-4 max-w-[100px]">
          <LucideAlignRight />
          <UserIcon />
        </Button>
      </DropdownMenuTrigger>


      <Show when='signed-out'>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <SignInButton mode="modal" >
              <Button> Sign In</Button>
            </SignInButton>
          </DropdownMenuItem>


          <DropdownMenuItem>
            <SignUpButton mode="modal" >
              <Button variant='destructive'> Sign Up</Button>
            </SignUpButton>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </Show>


      <Show when='signed-in'>
        <DropdownMenuContent align="end">
          {
            links.map((link) => {
              return (
                <DropdownMenuItem key={link.label}>
                  <Link className="capitalize w-full" href={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              )
            })
          }

          <DropdownMenuSeparator />

          <DropdownMenuItem>
            <SignOutLink />
          </DropdownMenuItem>



        </DropdownMenuContent>
      </Show>

    </DropdownMenu>

  );
}