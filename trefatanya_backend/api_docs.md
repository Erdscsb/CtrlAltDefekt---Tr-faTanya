# Flask Jokes API Documentation

This API provides endpoints for managing jokes, users, authentication, and voting functionality. All endpoints are prefixed with `/api/v1`.

## Setup and Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Installation Steps

1. **Clone or download the project** to your local machine

2. **Create a virtual environment**
   ```bash
   # Windows
   python -m venv venv
   
   # macOS/Linux
   python3 -m venv venv
   ```

3. **Activate the virtual environment**
   ```bash
   # Windows (Command Prompt)
   venv\Scripts\activate
   
   # Windows (PowerShell)
   venv\Scripts\Activate.ps1
   
   # macOS/Linux
   source venv/bin/activate
   ```

4. **Install required dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the application**
   ```bash
   python run.py
   ```

The API will be available at `http://localhost:5000`

### Deactivating Virtual Environment
When you're done working with the project:
```bash
deactivate
```

## Base URL
```
http://localhost:5000/api/v1
```

## Authentication

Most endpoints require authentication via Bearer token. Include the token in the Authorization header:

```
Authorization: Bearer <your_token_here>
```

Tokens are obtained through the login endpoint and are valid for 24 hours.

**CORS Support**: The API supports Cross-Origin Resource Sharing (CORS) for requests from `http://localhost:3000` for frontend development.

## Endpoints Overview

| Method | Endpoint | Auth Required | Admin Required | Description |
|--------|----------|---------------|----------------|-------------|
| POST | `/auth/register` | No | No | Register new user |
| POST | `/auth/login` | No | No | Login user |
| POST | `/auth/logout` | Yes | No | Logout user |
| GET | `/profile` | Yes | No | Get user profile |
| GET | `/jokes` | No | No | List accepted jokes (public) |
| GET | `/jokes/all` | Yes | Yes | List all jokes (admin) |
| GET | `/jokes/pending` | Yes | Yes | List pending jokes (admin) |
| GET | `/users/<user_id>/jokes` | Yes | No | List user's jokes |
| GET | `/jokes/<joke_id>` | No | No | Get specific joke |
| POST | `/jokes` | Yes | No | Submit new joke |
| DELETE | `/jokes/<joke_id>` | Yes | No | Soft delete joke |
| POST | `/jokes/<joke_id>/vote` | Yes | No | Vote on joke |
| POST | `/jokes/<joke_id>/accept` | Yes | Yes | Accept joke (admin) |
| POST | `/jokes/<joke_id>/reject` | Yes | Yes | Reject joke (admin) |

---

## Authentication Endpoints

### Register User

**POST** `/api/v1/auth/register`

Register a new user account.

#### Request Body
```json
{
  "felhasznalonev": "username123",
  "email": "user@example.com",
  "jelszo": "securepassword"
}
```

#### Required Fields
- `felhasznalonev`: Username (string)
- `email`: Email address (string)
- `jelszo`: Password (string)

#### Response (Success)
```json
{
  "message": "Sikeres regisztráció."
}
```
**Status Code**: 201

#### Response (Conflict)
```json
{
  "error": "A felhasználónév vagy e-mail cím már foglalt."
}
```
**Status Code**: 409

### Login User

**POST** `/api/v1/auth/login`

Authenticate user and receive access token.

#### Request Body
```json
{
  "email": "user@example.com",
  "jelszo": "securepassword"
}
```

#### Response (Success)
```json
{
  "message": "Sikeres bejelentkezés.",
  "token": "abc123def456...",
  "expires_at": "2025-01-16T15:30:00",
  "user": {
    "id": 1,
    "felhasznalonev": "username123",
    "szerepkor": "user"
  }
}
```
**Status Code**: 200

#### Response (Unauthorized)
```json
{
  "error": "Hibás e-mail cím vagy jelszó."
}
```
**Status Code**: 401

### Logout User

**POST** `/api/v1/auth/logout`

**Authentication**: Required

Logout user by invalidating their session token.

#### Response
```json
{
  "message": "Sikeres kijelentkezés."
}
```
**Status Code**: 200

### Get User Profile

**GET** `/api/v1/profile`

**Authentication**: Required

Get current user's profile information.

#### Response
```json
{
  "id": 1,
  "felhasznalonev": "username123",
  "email": "user@example.com",
  "szerepkor": "user",
  "regisztracio_datum": "2025-01-15 10:00:00"
}
```
**Status Code**: 200

---

## Joke Management Endpoints

### Get Accepted Jokes (Public)

**GET** `/api/v1/jokes`

Returns a list of all accepted (approved) jokes. This is the public endpoint that doesn't require authentication.

#### Response
```json
[
  {
    "id": 1,
    "cim": "Approved Joke Title",
    "szoveg": "The joke content...",
    "statusz": "accepted",
    "letrehozas_datum": "2025-01-15 10:30:00",
    "bekuldo_neve": "username123",
    "net_score": 5
  }
]
```

### Get All Jokes (Admin)

**GET** `/api/v1/jokes/all`

**Authentication**: Required  
**Admin Rights**: Required

Returns all jokes regardless of status (accepted, pending, rejected) for admin review.

#### Response
Same format as above, but includes jokes with all statuses.

### Get Pending Jokes (Admin)

**GET** `/api/v1/jokes/pending`

**Authentication**: Required  
**Admin Rights**: Required

Returns only jokes with "pending" status awaiting moderation.

#### Response
Same format as above, but only pending jokes.

### Get User's Jokes

**GET** `/api/v1/users/<user_id>/jokes`

**Authentication**: Required

Returns jokes submitted by a specific user. Users can see all their own jokes (including pending/rejected), while other users only see accepted jokes from that user. Admins can see all jokes from any user.

#### Parameters
- `user_id` (integer, required): The unique ID of the user whose jokes to retrieve

#### Permission Logic
- **Own jokes**: User sees all their jokes (pending, rejected, accepted)
- **Other user's jokes**: Only accepted jokes are visible
- **Admin**: Sees all jokes from any user

#### Response (Success)
```json
[
  {
    "id": 1,
    "cim": "My Joke Title",
    "szoveg": "The joke content...",
    "statusz": "pending",
    "letrehozas_datum": "2025-01-15 10:30:00",
    "bekuldo_neve": "username123",
    "net_score": 2
  },
  {
    "id": 2,
    "cim": "Another Joke",
    "szoveg": "Another joke...",
    "statusz": "accepted",
    "letrehozas_datum": "2025-01-14 15:20:00",
    "bekuldo_neve": "username123",
    "net_score": 8
  }
]
```

#### Response (User Not Found)
```json
{
  "error": "Felhasználó ID 999 nem található."
}
```
**Status Code**: 404

### Get Single Joke

**GET** `/api/v1/jokes/<joke_id>`

Returns detailed information about a specific joke by its ID.

#### Parameters
- `joke_id` (integer, required): The unique ID of the joke

#### Response (Success)
```json
{
  "id": 1,
  "cim": "Why did the chicken cross the road?",
  "szoveg": "To get to the other side!",
  "statusz": "accepted",
  "letrehozas_datum": "2025-01-15 10:30:00",
  "bekuldo_neve": "comedian123",
  "net_score": 12
}
```

### Submit New Joke

**POST** `/api/v1/jokes`

**Authentication**: Required

Submit a new joke. The authenticated user is automatically set as the submitter.

#### Request Body
```json
{
  "cim": "Joke Title",
  "szoveg": "The actual joke content"
}
```

#### Required Fields
- `cim`: The joke title (string)
- `szoveg`: The joke content (string)

#### Response (Success)
```json
{
  "message": "Vicc sikeresen beküldve.",
  "id": 15,
  "status": "pending"
}
```
**Status Code**: 201

### Delete Joke (Soft Delete)

**DELETE** `/api/v1/jokes/<joke_id>`

**Authentication**: Required

Soft deletes a joke. Users can only delete their own jokes, admins can delete any joke.

#### Response (Success)
```json
{
  "message": "Joke ID 5 has been successfully soft-deleted.",
  "new_status": "deleted"
}
```
**Status Code**: 200

#### Response (Forbidden)
```json
{
  "error": "Nincs jogosultsága a vicc törléséhez."
}
```
**Status Code**: 403

---

## Voting Endpoints

### Vote on Joke

**POST** `/api/v1/jokes/<joke_id>/vote`

**Authentication**: Required

Cast, change, or remove a vote on a specific joke. The authenticated user is the voter.

#### Parameters
- `joke_id` (integer, required): The unique ID of the joke to vote on

#### Request Body
```json
{
  "vote_type": "upvote"
}
```

#### Required Fields
- `vote_type`: Type of vote (string)
  - `"upvote"`: Positive vote (+1 to score)
  - `"downvote"`: Negative vote (-1 to score)
  - `"clear"`: Remove existing vote

#### Voting Behavior
- **First vote**: Creates a new vote record
- **Same vote twice**: Removes the vote (toggle off)
- **Different vote**: Changes the existing vote
- **Clear**: Removes any existing vote

#### Response Examples

**New Vote**
```json
{
  "message": "Új szavazat rögzítve: upvote."
}
```
**Status Code**: 201

**Vote Changed**
```json
{
  "message": "Szavazat módosítva: downvote."
}
```
**Status Code**: 200

**Vote Removed**
```json
{
  "message": "Szavazat visszavonva."
}
```
**Status Code**: 200

---

## Admin Moderation Endpoints

### Accept Joke

**POST** `/api/v1/jokes/<joke_id>/accept`

**Authentication**: Required  
**Admin Rights**: Required

Approve a pending joke, changing its status to "accepted".

#### Response (Success)
```json
{
  "message": "Vicc ID 5 státusza sikeresen módosítva: Jóváhagyva.",
  "new_status": "accepted"
}
```
**Status Code**: 200

### Reject Joke

**POST** `/api/v1/jokes/<joke_id>/reject`

**Authentication**: Required  
**Admin Rights**: Required

Reject a pending joke, changing its status to "rejected".

#### Response (Success)
```json
{
  "message": "Vicc ID 5 státusza sikeresen módosítva: Elutasítva.",
  "new_status": "rejected"
}
```
**Status Code**: 200

---

## User Roles

The API supports two user roles:

- **user**: Standard user (can submit jokes, vote, manage own content)
- **admin**: Administrator (all user permissions + moderation capabilities)

## Joke Status Flow

1. **pending**: Initial status when joke is submitted
2. **accepted**: Approved by admin, visible in public listings
3. **rejected**: Rejected by admin, not visible in public listings
4. **deleted**: Soft-deleted by user/admin, excluded from all listings

## Error Handling

### Authentication Errors

**Missing Token**
```json
{
  "error": "Hiányzó hitelesítési token."
}
```
**Status Code**: 401

**Invalid Token Format**
```json
{
  "error": "Hibás token formátum. 'Bearer <token>' szükséges."
}
```
**Status Code**: 401

**Expired Token**
```json
{
  "error": "Érvénytelen vagy lejárt token."
}
```
**Status Code**: 401

**Insufficient Permissions**
```json
{
  "error": "Hozzáférés megtagadva. Adminisztrátori jogosultság szükséges."
}
```
**Status Code**: 403

### General Error Codes

- **200 OK**: Successful operation
- **201 Created**: Resource successfully created
- **400 Bad Request**: Invalid request data
- **401 Unauthorized**: Authentication required or invalid
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **409 Conflict**: Resource already exists
- **500 Internal Server Error**: Server error occurred

## Notes

- Session tokens expire after 24 hours
- All timestamps are in ISO format: `YYYY-MM-DD HH:MM:SS`
- The net score calculation: `upvotes - downvotes`
- Soft-deleted jokes are excluded from all listing endpoints
- Users can only delete their own jokes (unless admin)
- Password hashing is handled automatically using bcrypt
- Hungarian language is used in response messages for user-facing content