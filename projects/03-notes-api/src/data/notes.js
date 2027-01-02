export const notes = [
{
  id: 1,
  title: "Go to Grocery Shop",
  body: "Drive bike to grocery store",
  pinned: false,
  createdAt: "2027-01-02T10:00:00.000Z",
  updatedAt: "2027-01-02T10:00:00.000Z"
},
{
  id: 2,
  title: "Buy milk",
  body: "2 litres, full cream",
  pinned: true,
  createdAt: "2027-02-02T10:00:00.000Z",
  updatedAt: "2027-02-02T10:00:00.000Z"
},
{
  id: 3,
  title: "Gym",
  body: "Go to gym and workout for atleast 1hr",
  pinned: true,
  createdAt: "2027-03-02T10:00:00.000Z",
  updatedAt: "2027-03-02T10:00:00.000Z"
},
]

let nextId = 4

export function createNote({title, body, pinned}) {
  const now = new Date().toISOString()
  const note = {id: nextId++, title, body, pinned, createdAt: now, updatedAt:now}
  notes.push(note)
  return note
}