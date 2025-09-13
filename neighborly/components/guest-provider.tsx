"use client"

import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"

type Coords = { lat: number; lng: number } | null

type GuestContextValue = {
  guestName: string | null
  setGuestName: (name: string | null) => void
  coords: Coords
  setCoords: (c: Coords) => void
  avatarUrl: string | null
  setAvatarUrl: (url: string | null) => void
  email: string | null
  setEmail: (e: string | null) => void
  phone: string | null
  setPhone: (p: string | null) => void
  location: string | null
  setLocation: (loc: string | null) => void
}

const GuestContext = createContext<GuestContextValue | undefined>(undefined)

export function GuestProvider({ children }: { children: React.ReactNode }) {
  const [guestName, setGuestNameState] = useState<string | null>(null)
  const [coords, setCoordsState] = useState<Coords>(null)
  const [avatarUrl, setAvatarUrlState] = useState<string | null>(null)
  const [email, setEmailState] = useState<string | null>(null)
  const [phone, setPhoneState] = useState<string | null>(null)
  const [location, setLocationState] = useState<string | null>(null)

  useEffect(() => {
    const n = localStorage.getItem("guestName")
    const c = localStorage.getItem("guestCoords")
    const a = localStorage.getItem("guestAvatarUrl")
    const e = localStorage.getItem("guestEmail")
    const p = localStorage.getItem("guestPhone")
    const loc = localStorage.getItem("guestLocation")
    if (n) setGuestNameState(n)
    if (c) {
      try {
        setCoordsState(JSON.parse(c))
      } catch {}
    }
    if (a) setAvatarUrlState(a)
    if (e) setEmailState(e)
    if (p) setPhoneState(p)
    if (loc) setLocationState(loc)
  }, [])

  const setGuestName = (name: string | null) => {
    setGuestNameState(name)
    if (name) localStorage.setItem("guestName", name)
    else localStorage.removeItem("guestName")
  }

  const setCoords = (c: Coords) => {
    setCoordsState(c)
    if (c) localStorage.setItem("guestCoords", JSON.stringify(c))
    else localStorage.removeItem("guestCoords")
  }

  const setAvatarUrl = (url: string | null) => {
    setAvatarUrlState(url)
    if (url) localStorage.setItem("guestAvatarUrl", url)
    else localStorage.removeItem("guestAvatarUrl")
  }

  const setEmail = (e: string | null) => {
    setEmailState(e)
    if (e) localStorage.setItem("guestEmail", e)
    else localStorage.removeItem("guestEmail")
  }

  const setPhone = (p: string | null) => {
    setPhoneState(p)
    if (p) localStorage.setItem("guestPhone", p)
    else localStorage.removeItem("guestPhone")
  }

  const setLocation = (loc: string | null) => {
    setLocationState(loc)
    if (loc) localStorage.setItem("guestLocation", loc)
    else localStorage.removeItem("guestLocation")
  }

  const value = useMemo(
    () => ({
      guestName,
      setGuestName,
      coords,
      setCoords,
      avatarUrl,
      setAvatarUrl,
      email,
      setEmail,
      phone,
      setPhone,
      location,
      setLocation,
    }),
    [guestName, coords, avatarUrl, email, phone, location],
  )

  return <GuestContext.Provider value={value}>{children}</GuestContext.Provider>
}

export function useGuest() {
  const ctx = useContext(GuestContext)
  if (!ctx) throw new Error("useGuest must be used within GuestProvider")
  return ctx
}
