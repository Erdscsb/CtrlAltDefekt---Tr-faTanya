# Flask Jokes API Documentation

This API provides endpoints for managing jokes, users, and voting functionality. All endpoints are prefixed with `/api/v1`.

## Base URL
```
http://localhost:5000/api/v1
```

## Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/jokes` | List all active jokes |
| GET | `/jokes/<joke_id>` | Get a specific joke by ID |
| POST | `/jokes` | Submit a new joke |
| DELETE | `/jokes/<joke_id>` | Soft delete a joke |
| POST | `/jokes/<joke_id>/vote` | Vote on a joke |

---

## 1. Get All Jokes

**GET** `/api/v1/jokes`

Returns a list of all active (non-deleted) jokes with their submitter information and net vote scores.

### Response
```json
[
  {
    "id": 1,
    "cim": "Joke Title",
    "szoveg": "The joke content goes here...",
    "statusz": "approved",
    "letrehozas_datum": "2025-01-15 10:30:00",
    "bekuldo_neve": "username123",
    "net_score": 5
  },
  {
    "id": 2,
    "cim": "Another Joke",
    "szoveg": "Another funny joke...",
    "statusz": "pending",
    "letrehozas_datum": "2025-01-14 15:20:00",
    "bekuldo_neve": "funnyuser",
    "net_score": -2
  }
]
```

### Response Fields
- `id`: Unique joke identifier
- `cim`: Joke title
- `szoveg`: Joke content/text
- `statusz`: Status (pending, approved, rejected, deleted)
- `letrehozas_datum`: Creation timestamp
- `bekuldo_neve`: Username of the person who submitted the joke
- `net_score`: Net voting score (upvotes - downvotes)

---

## 2. Get Single Joke

**GET** `/api/v1/jokes/<joke_id>`

Returns detailed information about a specific joke by its ID.

### Parameters
- `joke_id` (integer, required): The unique ID of the joke

### Example Request
```
GET /api/v1/jokes/1
```

### Response (Success)
```json
{
  "id": 1,
  "cim": "Why did the chicken cross the road?",
  "szoveg": "To get to the other side!",
  "statusz": "approved",
  "letrehozas_datum": "2025-01-15 10:30:00",
  "bekuldo_neve": "comedian123",
  "net_score": 12
}
```

### Response (Not Found)
```json
{
  "error": "Joke with ID 999 not found."
}
```
**Status Code**: 404

---

## 3. Submit New Joke

**POST** `/api/v1/jokes`

Submit a new joke for review. New jokes are automatically set to "pending" status.

### Request Body
```json
{
  "cim": "Joke Title",
  "szoveg": "The actual joke content",
  "bekuldo_id": 1
}
```

### Required Fields
- `cim`: The joke title (string)
- `szoveg`: The joke content (string)
- `bekuldo_id`: ID of the user submitting the joke (integer)

### Response (Success)
```json
{
  "message": "Joke submitted successfully.",
  "id": 15,
  "status": "pending"
}
```
**Status Code**: 201

### Response (Error)
```json
{
  "error": "Missing required fields."
}
```
**Status Code**: 400

---

## 4. Delete Joke (Soft Delete)

**DELETE** `/api/v1/jokes/<joke_id>`

Soft deletes a joke by changing its status to "deleted". The joke remains in the database but won't appear in listings.

### Parameters
- `joke_id` (integer, required): The unique ID of the joke to delete

### Example Request
```
DELETE /api/v1/jokes/5
```

### Response (Success)
```json
{
  "message": "Joke ID 5 has been successfully soft-deleted.",
  "new_status": "deleted"
}
```
**Status Code**: 200

### Response (Already Deleted)
```json
{
  "message": "Joke ID 5 is already marked as deleted."
}
```
**Status Code**: 200

### Response (Not Found)
```json
{
  "error": "Joke with ID 999 not found."
}
```
**Status Code**: 404

---

## 5. Vote on Joke

**POST** `/api/v1/jokes/<joke_id>/vote`

Cast, change, or remove a vote on a specific joke. Users can upvote, downvote, or clear their vote.

### Parameters
- `joke_id` (integer, required): The unique ID of the joke to vote on

### Request Body
```json
{
  "user_id": 1,
  "vote_type": "upvote"
}
```

### Required Fields
- `user_id`: ID of the user casting the vote (integer)
- `vote_type`: Type of vote (string)
  - `"upvote"`: Positive vote (+1 to score)
  - `"downvote"`: Negative vote (-1 to score)
  - `"clear"`: Remove existing vote

### Voting Behavior
- **First vote**: Creates a new vote record
- **Same vote twice**: Removes the vote (toggle off)
- **Different vote**: Changes the existing vote
- **Clear**: Removes any existing vote

### Response Examples

**New Vote**
```json
{
  "message": "New upvote successfully recorded."
}
```
**Status Code**: 201

**Vote Changed**
```json
{
  "message": "Vote successfully changed to downvote."
}
```
**Status Code**: 200

**Vote Toggled Off**
```json
{
  "message": "Existing upvote removed (vote toggled off)."
}
```
**Status Code**: 200

**Vote Cleared**
```json
{
  "message": "Vote successfully cleared."
}
```
**Status Code**: 200

### Error Responses

**Missing Fields**
```json
{
  "error": "Missing required fields (user_id, vote_type)."
}
```
**Status Code**: 400

**Invalid Vote Type**
```json
{
  "error": "Invalid vote_type. Must be 'upvote', 'downvote', or 'clear'."
}
```
**Status Code**: 400

**Joke or User Not Found**
```json
{
  "error": "Joke or User not found."
}
```
**Status Code**: 404

---

## Error Handling

All endpoints return appropriate HTTP status codes:

- **200 OK**: Successful operation
- **201 Created**: Resource successfully created
- **400 Bad Request**: Invalid request data
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error occurred

Error responses always include an `error` field with a descriptive message.

## Notes

- All jokes marked as "deleted" are excluded from the GET `/jokes` endpoint
- The net score calculation: `upvotes - downvotes`
- Timestamps are in ISO format: `YYYY-MM-DD HH:MM:SS`
- Vote changes are tracked with timestamps
- Users can only have one vote per joke at any time