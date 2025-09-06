export type User = {
  id: string
  name: string
  avatarUrl?: string
  rating?: number
  bio?: string
}

export type RequestStatus = "open" | "accepted" | "completed"
export type RequestType = "volunteer" | "paid"
export type Category = "Tutoring" | "Groceries" | "Pet Care" | "Errands" | "Tech Help" | "Other"

export type NeighborRequest = {
  id: string
  title: string
  description: string
  category: Category
  type: RequestType
  price?: number
  status: RequestStatus
  requesterId: string
  helperId?: string
  createdAt: string
  location?: string
}

export type Message = {
  id: string
  conversationId: string
  senderId: string
  text: string
  createdAt: string
}
