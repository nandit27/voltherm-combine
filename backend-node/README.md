# Voltherm Backend (Node + Express)

Drop-in replacement for the Java/Spring Boot backend. Same routes, same
response envelope, same JSON file storage. Tested against `curl` end-to-end.

## Run

```bash
cd backend-node
npm install
npm start            # listens on :8080
```

Default admin: `admin` / `admin123`. Override via `.env`.

## Endpoints

Public:
- `GET /api/products`, `GET /api/products/:id`, `GET /api/products/featured`
- `GET /api/products/:id/pdf` (download)
- `GET /api/certificates`
- `GET /api/contact-info`
- `POST /api/inquiries`
- `POST /api/admin/login`

Admin (session cookie required):
- `GET /api/admin/profile`
- `POST /api/admin/logout`
- `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`
- `POST /api/certificates`, `DELETE /api/certificates/:id`
- `GET /api/inquiries`, `PATCH /api/inquiries/:id/status`, `DELETE /api/inquiries`
- `PUT /api/contact-info`
- `POST /api/contact-info/offices`, `PUT/DELETE /api/contact-info/offices/:branchId`
- `POST /api/settings/password/initiate|verify`, `POST /api/settings/username`,
  `POST /api/settings/email/receiver|sender`

## Curl smoke tests

See `/tmp/test-products.sh`, `/tmp/test-cert-inq.sh`, `/tmp/test-contact.sh`,
`/tmp/test-settings.sh`, `/tmp/test-otp.js` for runnable examples.