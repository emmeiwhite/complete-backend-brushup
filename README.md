# Real World Product Thinking

1. Think in terms of resources
2. A resource is anything that our application manages.
3. Resources can be:

- Notes
- Users
- Comments
- Tasks

Mental Model:

    `FE —> API —> Backend —> Database`

`API (Acts as a bridge)` and helps to connect FE with BE. Middle Layer with which a Frontend User shares data and requests resources from the BE (application)

## Now, resource creation with API

1. Create a note (resource / data)

```js
app.post('/notes', callback)
```

### `REST`:

`REST (REpresentational State Transfer)` is an `architectural style` for designing networked applications, while a RESTful API is a specific web service that follows these design principles.

#### Core Concepts

- **Resources as Nouns**: Everything in REST is a "resource" (e.g., a user, a product, or an order). Each resource is identified by a unique URL (Uniform Resource Locator).

- **Statelessness**: Every request from a client to a server must contain all the information needed to process it. The server does not remember previous interactions.

- **Client-Server Separation**: The frontend (client) and backend (server) are separate. This allows you to update one without breaking the other.

You don’t design `“actions”`.

You design `resources` + `standard operations`

## 🧱 Core REST Principles (only what matters)

**1. Resource-based**

👉 Everything is a `resource` (noun)

- /notes
- /users

NOT:

- /createNote ❌

**2. HTTP methods = actions**
| Method | Meaning |
| ------ | ---------------- |
| GET | Read |
| POST | Create |
| PATCH | Update (partial) |
| DELETE | Remove |

### 🧠 Mental model (Delete example)

- `DELETE = “locate resource → remove → confirm result”`

```
Note.findOneAndDelete({
  _id: id,
  userId: currentUser.id
})
```

Prevents deleting others’ data
