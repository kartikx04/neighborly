"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "./mode-toggle"
import { cn } from "@/lib/utils"
import { useGuest } from "@/components/guest-provider"
import { Menu, LogOut, User, Settings } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import * as React from "react"

const nav = [
  { href: "/", label: "Home" },
  { href: "/requests", label: "Requests" },
  { href: "/dashboard", label: "Dashboard" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { guestName, setGuestName, avatarUrl, setAvatarUrl, email, setEmail, phone, setPhone, setCoords } = useGuest()
  const initials = React.useMemo(() => guestName?.trim()?.[0]?.toUpperCase() || "G", [guestName])
  const isAuthed = !!email

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#3B7A57] text-white font-semibold">
              N
            </span>
            <span className="font-semibold">Neighborly</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground",
                  pathname === item.href && "text-foreground bg-muted",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden md:inline-flex">
            <Link href="/requests/new">Post Request</Link>
          </Button>
          {guestName ? <span className="hidden text-sm text-muted-foreground md:inline">Hi, {guestName}</span> : null}
          <ModeToggle />
          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="mt-4 flex flex-col gap-2">
                  <Button className="justify-start" onClick={() => router.push("/requests/new")}>
                    Post Request
                  </Button>
                  {nav.map((item) => (
                    <Button
                      key={item.href}
                      variant={pathname === item.href ? "secondary" : "ghost"}
                      className="justify-start"
                      onClick={() => router.push(item.href)}
                    >
                      {item.label}
                    </Button>
                  ))}
                  {!isAuthed ? (
                    <Button variant="outline" onClick={() => router.push("/auth/login")}>
                      Sign up / Login
                    </Button>
                  ) : (
                    <>
                      <Button variant="ghost" className="justify-start" onClick={() => router.push("/profile")}>
                        <User className="mr-2 h-4 w-4" />
                        View Profile
                      </Button>
                      <Button variant="ghost" className="justify-start" onClick={() => router.push("/settings")}>
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setGuestName(null)
                          setEmail(null)
                          setPhone(null)
                          setAvatarUrl(null)
                          setCoords(null)
                          router.push("/")
                        }}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </Button>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open profile menu">
                <Avatar className="h-7 w-7">
                  <AvatarImage
                    src={avatarUrl || "/placeholder.svg?height=40&width=40&query=profile"}
                    alt={guestName || "Profile"}
                  />
                  <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="line-clamp-1">{isAuthed ? guestName || "User" : "Guest"}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {!isAuthed ? (
                <DropdownMenuItem onClick={() => router.push("/auth/login")}>Sign up / Login</DropdownMenuItem>
              ) : (
                <>
                  <DropdownMenuItem onClick={() => router.push("/profile")}>
                    <User className="mr-2 h-4 w-4" />
                    View Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      setGuestName(null)
                      setEmail(null)
                      setPhone(null)
                      setAvatarUrl(null)
                      setCoords(null)
                      router.push("/")
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
