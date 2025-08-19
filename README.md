### Liveblocks LiveList Undo/Redo bug

Provide Liveblocks token at the `.env` file with key: `VITE_LB_KEY`

### Description

In `applySetChildKeyUndoRedo`, a new position is created for an **_existing_** element that exists on.

When the server receives this operation, it sees that there is a conflict and creates a **_new position for the item_** from `undo/redo`.

As I see this situation, the client that sent the `undo/redo` will receive the new position as a fix in the `applySetChildKeyAck`.

Other clients will simply receive an operation that will be processed in the `applySetChildKeyRemote`.

But for other clients, the **_element that has the old position_** from `undo/redo` will remain in the same place, while the **_current client's position has been shifted_**.

### Steps

Before each test, please delete the storage at the dashboard

1. Create initial storage on `any client` and reload both clients
2. In `client A` use action: `Move third element`
3. In `client B` use action: `Insert element at third position`
4. In `client A` use action: `Undo move operation`

### Result

As a result you'll see at the `client A` this order:
* element-1
* element-2
* element-3
* element-5
* element-4

And at the `client B` this order:
* element-1
* element-2
* element-5
* element-3
* element-4