import type { NeighborRequest, User, Message, Category } from "./types"

export const demoUsers: User[] = [
  {
    id: "u1",
    name: "Alex Kim",
    avatarUrl: "/avatar-alex.png",
    rating: 4.8,
    bio: "Teacher and neighbor since 2018",
  },
  {
    id: "u2",
    name: "Priya Singh",
    avatarUrl: "/avatar-priya.png",
    rating: 4.9,
    bio: "Tech helper and dog lover",
  },
  {
    id: "u3",
    name: "Jordan Lee",
    avatarUrl: "/avatar-jordan.png",
    rating: 4.7,
    bio: "Enjoys errands and groceries",
  },
]

export const categories: Category[] = ["Tutoring", "Groceries", "Pet Care", "Errands", "Tech Help", "Other"]

export const demoRequests: NeighborRequest[] = [
  {
    id: "r1",
    title: "Math tutoring for 8th grader",
    description: "Need help once a week for algebra basics. Friendly and patient tutor appreciated.",
    category: "Tutoring",
    type: "paid",
    price: 25,
    status: "open",
    requesterId: "u1",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    location: "Maple St.",
  },
  {
    id: "r2",
    title: "Grocery pickup on Saturday",
    description: "Pick up essentials from local market. Reimbursement provided.",
    category: "Groceries",
    type: "volunteer",
    status: "open",
    requesterId: "u2",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    location: "Oak Ave.",
  },
  {
    id: "r3",
    title: "Dog walking this evening",
    description: "Short 20-minute walk for our lab. Friendly dog.",
    category: "Pet Care",
    type: "paid",
    price: 10,
    status: "accepted",
    requesterId: "u3",
    helperId: "u2",
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    location: "Pine Rd.",
  },
  {
    id: "r4",
    title: "Fix Wi-Fi issues",
    description: "Router keeps disconnecting. Need troubleshooting.",
    category: "Tech Help",
    type: "volunteer",
    status: "completed",
    requesterId: "u2",
    helperId: "u1",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    location: "Cedar Ln.",
  },
]

export const demoMessages: Message[] = [
  {
    id: "m1",
    conversationId: "c1",
    senderId: "u1",
    text: "Hi! Is this still available?",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "m2",
    conversationId: "c1",
    senderId: "u2",
    text: "Yes! I can help this afternoon.",
    createdAt: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
  },
  {
    id: "m3",
    conversationId: "c1",
    senderId: "u1",
    text: "Great, thank you!",
    createdAt: new Date(Date.now() - 1000 * 60 * 27).toISOString(),
  },
]

export function getUserById(id?: string) {
  return demoUsers.find((u) => u.id === id)
}

export function getRequestById(id: string) {
  return demoRequests.find((r) => r.id === id)
}
