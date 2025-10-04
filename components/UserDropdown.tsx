"use client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { LogOut } from "lucide-react"
import NAV_ITEMS from "@/lib/constants"
import NavItems from "./NavItems"
const UserDropdown = () => {
    const router = useRouter();

    const handleLogout =()=>{
        // Perform logout logic here (e.g., clear auth tokens, update state)
        // After logout, redirect to the login page
        router.push("/login");
    }
    const user ={ name: "John Doe", email: "john.doe@example" };
  return (
    <DropdownMenu>
     <DropdownMenuTrigger asChild>
      <Button variant={"ghost"} 
      className="flex items-center gap-3 text-gray-400 hover:text-yellow-500">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">{user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="hidden md:flex flex-col items-start">
          <span className="text-sm font-medium text-gray-400">
            {user.name}
          </span>
        </div>

      </Button>
      
     </DropdownMenuTrigger>
  <DropdownMenuContent>

    <DropdownMenuLabel>
      <div className="flex relative gap-3 py-2 items-center">
           <Avatar className="h-8 w-8">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">{user.name[0]}</AvatarFallback>
          </Avatar>
            <div className="flex flex-col items-start">
          <span className="text-sm font-medium text-gray-400">
            {user.name}
          </span>
          <span className="text-sm font-medium text-gray-400">
            {user.email}
          </span>
        </div>
       </div> 
    </DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem onClick={handleLogout}>
      <LogOut className="h-4 w-4" />
      Logout
      </DropdownMenuItem>
     <DropdownMenuSeparator  className="sm:hidden block"/>
     <nav className="sm:hidden flex flex-col">
      <NavItems/>
     </nav>
  </DropdownMenuContent>
</DropdownMenu>
  )
}

export default UserDropdown