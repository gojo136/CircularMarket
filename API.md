# API Documentation - Circular Economy Marketplace

This document provides comprehensive API documentation for the Circular Economy Marketplace platform.

## Base URL
```
Production: https://your-domain.com/api
Development: http://localhost:3000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Response Format

All API responses follow this structure:
```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "error": null
}
```

Error responses:
```json
{
  "success": false,
  "data": null,
  "message": null,
  "error": "Error message"
}
```

## Authentication Endpoints

### POST /api/auth/signup
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "role": "waste_generator",
  "phone": "+91 9876543210",
  "location": {
    "lat": 28.6139,
    "lng": 77.2090,
    "address": "New Delhi, India"
  }
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "waste_generator",
    "phone": "+91 9876543210",
    "location": {
      "lat": 28.6139,
      "lng": 77.2090,
      "address": "New Delhi, India"
    },
    "verified": false
  }
}
```

### POST /api/auth/login
Authenticate user and get access token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "waste_generator",
    "verified": false
  }
}
```

## Materials Endpoints

### GET /api/materials
Get paginated list of materials.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `type` (string): Filter by material type
- `qualityGrade` (string): Filter by quality grade (A, B, C)
- `status` (string): Filter by status (default: available)

**Response:**
```json
{
  "materials": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "title": "Clean Plastic Bottles",
      "type": "Plastic",
      "quantity": 500,
      "unit": "kg",
      "qualityGrade": "A",
      "description": "High-quality PET bottles...",
      "images": ["https://example.com/image1.jpg"],
      "price": 15,
      "location": {
        "lat": 28.6139,
        "lng": 77.2090,
        "address": "New Delhi, India"
      },
      "generatorId": {
        "name": "John Doe",
        "phone": "+91 9876543210",
        "verified": true
      },
      "status": "available",
      "journeyHash": "a1b2c3d4e5f6...",
      "createdAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### POST /api/materials
Create a new material listing. **Requires Authentication**

**Request Body:**
```json
{
  "title": "Clean Plastic Bottles",
  "type": "Plastic",
  "quantity": 500,
  "unit": "kg",
  "qualityGrade": "A",
  "description": "High-quality PET bottles, cleaned and sorted",
  "images": ["https://example.com/image1.jpg"],
  "price": 15,
  "location": {
    "lat": 28.6139,
    "lng": 77.2090,
    "address": "New Delhi, India"
  }
}
```

**Response:**
```json
{
  "message": "Material listed successfully",
  "material": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "title": "Clean Plastic Bottles",
    "type": "Plastic",
    "quantity": 500,
    "unit": "kg",
    "qualityGrade": "A",
    "description": "High-quality PET bottles...",
    "images": ["https://example.com/image1.jpg"],
    "price": 15,
    "location": {
      "lat": 28.6139,
      "lng": 77.2090,
      "address": "New Delhi, India"
    },
    "generatorId": "60f7b3b3b3b3b3b3b3b3b3b3",
    "status": "available",
    "journeyHash": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    "journeySteps": [
      {
        "step": "Collection",
        "timestamp": "2024-01-15T10:00:00.000Z",
        "location": "New Delhi, India",
        "actor": "60f7b3b3b3b3b3b3b3b3b3b3",
        "hash": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
      }
    ],
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
}
```

### GET /api/materials/search
Smart search materials with matching algorithm. **Requires Authentication**

**Query Parameters:**
- `q` (string): Search query
- `type` (string): Filter by material type
- `qualityGrade` (string): Filter by quality grade
- `maxDistance` (number): Maximum distance in km (default: 50)

**Response:**
```json
{
  "matches": [
    {
      "material": {
        "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
        "title": "Clean Plastic Bottles",
        "type": "Plastic",
        "quantity": 500,
        "unit": "kg",
        "qualityGrade": "A",
        "description": "High-quality PET bottles...",
        "images": ["https://example.com/image1.jpg"],
        "price": 15,
        "location": {
          "lat": 28.6139,
          "lng": 77.2090,
          "address": "New Delhi, India"
        },
        "generatorId": {
          "name": "John Doe",
          "verified": true
        },
        "createdAt": "2024-01-15T10:00:00.000Z"
      },
      "matchScore": 85,
      "proximityScore": 90,
      "priceCompatibility": 80,
      "quantityMatch": 85,
      "qualityGrade": 100
    }
  ],
  "total": 15
}
```

### GET /api/materials/:id
Get material details by ID.

**Response:**
```json
{
  "material": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "title": "Clean Plastic Bottles",
    "type": "Plastic",
    "quantity": 500,
    "unit": "kg",
    "qualityGrade": "A",
    "description": "High-quality PET bottles...",
    "images": ["https://example.com/image1.jpg"],
    "price": 15,
    "location": {
      "lat": 28.6139,
      "lng": 77.2090,
      "address": "New Delhi, India"
    },
    "generatorId": {
      "name": "John Doe",
      "phone": "+91 9876543210",
      "verified": true
    },
    "status": "available",
    "journeyHash": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    "journeySteps": [
      {
        "step": "Collection",
        "timestamp": "2024-01-15T10:00:00.000Z",
        "location": "New Delhi, India",
        "actor": "John Doe",
        "hash": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
      }
    ],
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
}
```

## Transaction Endpoints

### POST /api/transactions
Create a new transaction. **Requires Authentication**

**Request Body:**
```json
{
  "materialId": "60f7b3b3b3b3b3b3b3b3b3b3",
  "quantity": 100,
  "price": 1500
}
```

**Response:**
```json
{
  "message": "Transaction created successfully",
  "transaction": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b4",
    "materialId": "60f7b3b3b3b3b3b3b3b3b3b3",
    "buyerId": "60f7b3b3b3b3b3b3b3b3b3b5",
    "sellerId": "60f7b3b3b3b3b3b3b3b3b3b6",
    "status": "pending",
    "price": 1500,
    "quantity": 100,
    "commission": 45,
    "journeyHash": "b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7",
    "timestamp": "2024-01-15T14:30:00.000Z"
  }
}
```

### GET /api/transactions
Get user's transactions. **Requires Authentication**

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `status` (string): Filter by status

**Response:**
```json
{
  "transactions": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b4",
      "materialId": {
        "title": "Clean Plastic Bottles",
        "type": "Plastic",
        "images": ["https://example.com/image1.jpg"]
      },
      "buyerId": {
        "name": "Jane Smith"
      },
      "sellerId": {
        "name": "John Doe"
      },
      "status": "completed",
      "price": 1500,
      "quantity": 100,
      "commission": 45,
      "timestamp": "2024-01-15T14:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

### PUT /api/transactions/:id
Update transaction status. **Requires Authentication**

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Response:**
```json
{
  "message": "Transaction updated successfully",
  "transaction": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b4",
    "status": "confirmed",
    "updatedAt": "2024-01-15T15:00:00.000Z"
  }
}
```

## Journey Tracking Endpoints

### GET /api/journey/:hash
Get material journey by hash.

**Response:**
```json
{
  "journey": {
    "materialId": "60f7b3b3b3b3b3b3b3b3b3b3",
    "title": "Clean Plastic Bottles",
    "type": "Plastic",
    "journeyHash": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    "verified": true,
    "steps": [
      {
        "step": "Collection",
        "timestamp": "2024-01-15T10:00:00.000Z",
        "location": "New Delhi, India",
        "actor": "John Doe",
        "hash": "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
        "photoUrl": "https://example.com/photo1.jpg"
      },
      {
        "step": "Verification",
        "timestamp": "2024-01-15T14:30:00.000Z",
        "location": "Quality Control Center",
        "actor": "QC Inspector #456",
        "hash": "b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7",
        "photoUrl": "https://example.com/photo2.jpg"
      }
    ]
  }
}
```

### POST /api/journey/:hash/step
Add a new step to material journey. **Requires Authentication**

**Request Body:**
```json
{
  "step": "Transport",
  "location": "En route to Mumbai",
  "photoUrl": "https://example.com/photo3.jpg"
}
```

**Response:**
```json
{
  "message": "Journey step added successfully",
  "step": {
    "step": "Transport",
    "timestamp": "2024-01-16T08:00:00.000Z",
    "location": "En route to Mumbai",
    "actor": "Transport Vehicle #789",
    "hash": "c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8",
    "photoUrl": "https://example.com/photo3.jpg"
  }
}
```

## User Endpoints

### GET /api/users/profile
Get current user profile. **Requires Authentication**

**Response:**
```json
{
  "user": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "waste_generator",
    "phone": "+91 9876543210",
    "location": {
      "lat": 28.6139,
      "lng": 77.2090,
      "address": "New Delhi, India"
    },
    "verified": true,
    "createdAt": "2024-01-10T10:00:00.000Z"
  }
}
```

### PUT /api/users/profile
Update user profile. **Requires Authentication**

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "+91 9876543211",
  "location": {
    "lat": 28.7041,
    "lng": 77.1025,
    "address": "Gurgaon, Haryana, India"
  }
}
```

**Response:**
```json
{
  "message": "Profile updated successfully",
  "user": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "name": "John Smith",
    "email": "john@example.com",
    "role": "waste_generator",
    "phone": "+91 9876543211",
    "location": {
      "lat": 28.7041,
      "lng": 77.1025,
      "address": "Gurgaon, Haryana, India"
    },
    "verified": true,
    "updatedAt": "2024-01-15T16:00:00.000Z"
  }
}
```

## Notification Endpoints

### GET /api/notifications
Get user notifications. **Requires Authentication**

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 20)
- `read` (boolean): Filter by read status

**Response:**
```json
{
  "notifications": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b7",
      "type": "material_match",
      "message": "New buyer interested in your Plastic Bottles listing",
      "sentVia": "in_app",
      "timestamp": "2024-01-15T12:00:00.000Z",
      "read": false
    },
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b8",
      "type": "transaction",
      "message": "Payment received for Metal Scraps transaction",
      "sentVia": "sms",
      "timestamp": "2024-01-14T18:30:00.000Z",
      "read": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 15,
    "pages": 1
  }
}
```

### PUT /api/notifications/:id/read
Mark notification as read. **Requires Authentication**

**Response:**
```json
{
  "message": "Notification marked as read",
  "notification": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b7",
    "read": true,
    "updatedAt": "2024-01-15T16:30:00.000Z"
  }
}
```

## Upload Endpoints

### POST /api/upload/image
Upload image to Cloudinary. **Requires Authentication**

**Request Body:** (multipart/form-data)
- `image`: Image file

**Response:**
```json
{
  "message": "Image uploaded successfully",
  "imageUrl": "https://res.cloudinary.com/your-cloud/image/upload/v1642234567/materials/abc123.jpg",
  "publicId": "materials/abc123"
}
```

## Analytics Endpoints

### GET /api/analytics/dashboard
Get dashboard analytics. **Requires Authentication**

**Response:**
```json
{
  "analytics": {
    "totalMaterials": 25,
    "totalTransactions": 12,
    "totalRevenue": 45000,
    "averageMatchScore": 85,
    "materialsByType": {
      "Plastic": 10,
      "Metal": 8,
      "Paper": 5,
      "E-waste": 2
    },
    "transactionsByStatus": {
      "completed": 8,
      "pending": 3,
      "cancelled": 1
    },
    "revenueByMonth": [
      { "month": "Jan", "revenue": 15000 },
      { "month": "Feb", "revenue": 18000 },
      { "month": "Mar", "revenue": 12000 }
    ]
  }
}
```

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 422 | Unprocessable Entity - Validation error |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error - Server error |

## Rate Limiting

API endpoints are rate limited to prevent abuse:

- **Authentication endpoints**: 5 requests per minute per IP
- **Search endpoints**: 30 requests per minute per user
- **Upload endpoints**: 10 requests per minute per user
- **Other endpoints**: 60 requests per minute per user

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 59
X-RateLimit-Reset: 1642234567
```

## Webhooks

### Material Status Updates
Webhook URL: `POST /api/webhooks/material-status`

**Payload:**
```json
{
  "event": "material.status.updated",
  "materialId": "60f7b3b3b3b3b3b3b3b3b3b3",
  "oldStatus": "available",
  "newStatus": "sold",
  "timestamp": "2024-01-15T16:00:00.000Z"
}
```

### Transaction Updates
Webhook URL: `POST /api/webhooks/transaction-status`

**Payload:**
```json
{
  "event": "transaction.status.updated",
  "transactionId": "60f7b3b3b3b3b3b3b3b3b3b4",
  "oldStatus": "pending",
  "newStatus": "confirmed",
  "timestamp": "2024-01-15T16:00:00.000Z"
}
```

## SDK Examples

### JavaScript/Node.js
```javascript
const CircularMarketAPI = require('circular-market-sdk');

const client = new CircularMarketAPI({
  baseURL: 'https://your-domain.com/api',
  token: 'your-jwt-token'
});

// Search materials
const matches = await client.materials.search({
  query: 'plastic bottles',
  type: 'Plastic',
  maxDistance: 50
});

// Create material
const material = await client.materials.create({
  title: 'Clean Plastic Bottles',
  type: 'Plastic',
  quantity: 500,
  unit: 'kg',
  qualityGrade: 'A',
  price: 15
});
```

### Python
```python
from circular_market import CircularMarketAPI

client = CircularMarketAPI(
    base_url='https://your-domain.com/api',
    token='your-jwt-token'
)

# Search materials
matches = client.materials.search(
    query='plastic bottles',
    type='Plastic',
    max_distance=50
)

# Create material
material = client.materials.create({
    'title': 'Clean Plastic Bottles',
    'type': 'Plastic',
    'quantity': 500,
    'unit': 'kg',
    'qualityGrade': 'A',
    'price': 15
})
```

## Testing

Use the following test credentials for API testing:

```
Waste Generator:
Email: generator@demo.com
Password: demo123

Recycler:
Email: recycler@demo.com
Password: demo123

Manufacturer:
Email: manufacturer@demo.com
Password: demo123

Informal Worker:
Email: worker@demo.com
Password: demo123
```

## Support

For API support and questions:
- Email: api-support@your-domain.com
- Documentation: https://docs.your-domain.com
- Status Page: https://status.your-domain.com

---

*API Version: 1.0.0*
*Last Updated: January 2024*