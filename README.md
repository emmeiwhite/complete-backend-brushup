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
