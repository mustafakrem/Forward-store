"use client"
import React from "react"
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
import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from "next-themes"

export default function DarkMode() {
  const { setTheme } = useTheme();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <SunIcon className="absolute scale-100 w-[1.2rem] h-[1.2rem] dark:scale-0" />
          <MoonIcon className="absolute scale-0 w-[1.2rem] h-[1.2rem] dark:scale-100" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => setTheme("light")}> Light</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}> Dark</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}> System</DropdownMenuItem>
      </DropdownMenuContent>


    </DropdownMenu>
  );
}