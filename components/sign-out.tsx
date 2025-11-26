"use client";
import { signOut } from "next-auth/react";
import { DropdownMenuItem } from "./components/ui/dropdown-menu";
import { LogOut } from "lucide-react";

export default function SignOut() {
  return (
    <DropdownMenuItem onClick={() => signOut()} className="cursor-pointer">
      <LogOut className="mr-2 h-4 w-4" />
      Logout
    </DropdownMenuItem>
  );
}
