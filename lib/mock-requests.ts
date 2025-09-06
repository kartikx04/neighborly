export type RequestCategory = "Groceries" | "Tutoring" | "Pet Care" | "Other"
export type RequestType = "Volunteer" | "Paid"

export type NeighborRequest = {
  id: string
  title: string
  description: string
  category: RequestCategory
  type: RequestType
  price?: number
  location: string
  coords: { lat: number; lng: number }
  user: { name: string; avatar?: string }
}

export const MOCK_REQUESTS: NeighborRequest[] = [
  {
    id: "r1",
    title: "Grocery pickup",
    description: "Need someone to pick up groceries from the local market.",
    category: "Groceries",
    type: "Paid",
    price: 15,
    location: "Maple St & 3rd",
    coords: { lat: 37.776, lng: -122.416 },
    user: { name: "Alice" },
  },
  {
    id: "r2",
    title: "Math tutoring",
    description: "Help with algebra homework for 8th grader.",
    category: "Tutoring",
    type: "Volunteer",
    location: "Pine Ave",
    coords: { lat: 37.772, lng: -122.423 },
    user: { name: "Ben" },
  },
  {
    id: "r3",
    title: "Dog walking",
    description: "Walk my labrador for 30 minutes.",
    category: "Pet Care",
    type: "Paid",
    price: 10,
    location: "Sunset Blvd",
    coords: { lat: 37.781, lng: -122.428 },
    user: { name: "Cara" },
  },
]
