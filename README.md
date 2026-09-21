# 🐕 MJU Dogs Point — ระบบแสดงตำแหน่งสุนัขในมหาวิทยาลัยแม่โจ้

เว็บแอปพลิเคชันสำหรับรวบรวมข้อมูลสุนัขจรภายในมหาวิทยาลัยแม่โจ้ และแสดง **บริเวณที่พบเจอสุนัขแต่ละตัวเป็นประจำ** บนแผนที่ภาพถ่ายดาวเทียม พร้อมจำแนกระดับความเป็นมิตรด้วยสีของหมุด เพื่อเป็นข้อมูลความปลอดภัยให้กับนักศึกษาและบุคลากร

> ⚠️ **ระบบนี้ไม่ใช่การติดตามสุนัขแบบเรียลไทม์ (Real-time tracking)**
> หมุดบนแผนที่คือ "บริเวณที่สุนัขตัวนั้นมักจะอยู่" ซึ่งผู้ดูแลระบบเป็นผู้ปักและปรับปรุงข้อมูลเอง

### 📦 Repository

โปรเจกต์นี้แยกเป็น 2 repository:

| ส่วน | Repository | โฟลเดอร์ |
|------|-----------|---------|
| Backend (NestJS) | [dogMJU_back](https://github.com/mongrai555/dogMJU_back) | `dog_back/` ← **repo นี้** |
| Frontend (Next.js) | [dogMJU_front](https://github.com/mongrai555/dogMJU_front) | `dog_front/` |

ต้อง clone ทั้งสอง repo ไว้ในโฟลเดอร์เดียวกันจึงจะรันระบบได้ครบ

---

## 📑 สารบัญ

- [ภาพรวมระบบ](#-ภาพรวมระบบ)
- [เทคโนโลยีที่ใช้](#-เทคโนโลยีที่ใช้)
- [โครงสร้างโปรเจกต์](#-โครงสร้างโปรเจกต์)
- [การนำแผนที่มาใช้](#-การนำแผนที่มาใช้-map-implementation)
- [โครงสร้างข้อมูล](#-โครงสร้างข้อมูล-data-model)
- [API Endpoints](#-api-endpoints)
- [ระบบ Authentication](#-ระบบ-authentication)
- [การติดตั้งและรันโปรเจกต์](#-การติดตั้งและรันโปรเจกต์)
- [Environment Variables](#-environment-variables)
- [การ Deploy](#-การ-deploy)

---

## 🎯 ภาพรวมระบบ

### ฝั่งผู้ใช้ทั่วไป (Public)

| หน้า | เส้นทาง | รายละเอียด |
|------|---------|-----------|
| **Home** | `/` | แผนที่ดาวเทียมของมหาวิทยาลัย แสดงหมุดสุนัขตามสีประเภท คลิกหมุดเพื่อดูรายละเอียด |
| **Dogs** | `/dogs` | รายการสุนัขแบบการ์ด แสดงรูป ชื่อ เพศ และประเภท |
| **News** | `/news` | ข่าวสารเกี่ยวกับสุนัขในมหาวิทยาลัย (แบ่งหน้า + แยกหมวดหมู่) |
| **About** | `/about` | ข้อมูลผู้จัดทำและทีมพัฒนา |

### ฝั่งผู้ดูแลระบบ (Admin)

| หน้า | เส้นทาง | รายละเอียด |
|------|---------|-----------|
| **Login** | `/login/admin` | เข้าสู่ระบบด้วย username / password (เข้าหน้า admin โดยตรงไม่ได้) |
| **Dashboard** | `/admin` | จัดการโลเคชัน, ข้อมูลสุนัข, ข่าว, หน้า About และผู้ใช้งาน |

ความสามารถในหน้า Dashboard:

- ปักหมุดตำแหน่งสุนัขด้วยการ **คลิกบนแผนที่โดยตรง**
- เพิ่ม / แก้ไข / ลบ ข้อมูลสุนัข พร้อมอัปโหลดรูป
- **เปิด–ปิดการแสดงหมุด** (`location.visible`) เพื่อคุมว่าหมุดไหนจะโชว์บนแผนที่ฝั่งผู้ใช้
- จัดการข่าว และข้อมูลทีมผู้จัดทำ
- จัดการผู้ใช้งานระบบ (เฉพาะ role `admin`)

### 🎨 การจำแนกประเภทสุนัขด้วยสี

| สี | ค่าในระบบ | ความหมาย | Hex |
|----|-----------|----------|-----|
| 🟢 เขียว | `friendly` | เล่นได้ เข้าหาได้ | `#2E7D32` |
| 🟡 เหลือง | `wary` | ขี้ระแวง ควรรักษาระยะ | `#FBC02D` |
| 🔴 แดง | `danger` | ห้ามเข้าใกล้ | `#D32F2F` |

---

## 🛠 เทคโนโลยีที่ใช้

### Frontend — `dog_front` (port 3000)

| เทคโนโลยี | เวอร์ชัน | หน้าที่ |
|-----------|---------|--------|
| **Next.js** (App Router) | 16.2.10 | เฟรมเวิร์กหลัก, routing, dynamic import |
| **React** | 19.2.4 | UI library |
| **TypeScript** | ^5 | Type safety |
| **Tailwind CSS** | ^4 | Styling ทั้งหมด (utility-first) |
| **Leaflet** | ^1.9.4 | ไลบรารีแผนที่ (โอเพนซอร์ส) |
| **react-leaflet** | ^5.0.0 | React binding ของ Leaflet |

### Backend — `dog_back` (port 3001)

| เทคโนโลยี | เวอร์ชัน | หน้าที่ |
|-----------|---------|--------|
| **NestJS** | ^11 | เฟรมเวิร์ก REST API (โครงแบบ Module/Controller/Service) |
| **Mongoose** + `@nestjs/mongoose` | ^9 / ^11 | ODM เชื่อมต่อ MongoDB |
| **@nestjs/config** | ^4 | จัดการ Environment variables |
| **@nestjs/serve-static** | ^5 | เสิร์ฟไฟล์รูปที่อัปโหลดผ่าน `/public` |
| **Multer** (`@nestjs/platform-express`) | — | รับไฟล์อัปโหลด (จำกัด 10 MB, เฉพาะรูปภาพ) |
| **jsonwebtoken** | ^9 | ออก/ตรวจสอบ JWT (อายุ 7 วัน) |
| **bcryptjs** | ^3 | เข้ารหัสรหัสผ่าน (salt rounds = 10) |

### Database & Infrastructure

| รายการ | รายละเอียด |
|--------|-----------|
| **MongoDB Atlas** | ฐานข้อมูลหลัก (cloud, cluster ชื่อ `cluster0`, database `dog_mju`) |
| **Render** | โฮสต์ Backend (Node, region Singapore) |
| **Esri ArcGIS Tile Service** | แหล่งภาพแผนที่ดาวเทียม (ฟรี ไม่ต้องใช้ API Key) |

---

## 📁 โครงสร้างโปรเจกต์

โครงสร้างเมื่อ clone ทั้งสอง repo ไว้ในโฟลเดอร์เดียวกัน:

```
dog_mju/
├── dog_mju.md              # เอกสาร requirement ตั้งต้นของโปรเจกต์
├── README.md               # ไฟล์นี้
│
├── dog_front/              # Next.js (Frontend) — repo: dogMJU_front
│   └── src/
│       ├── app/
│       │   ├── page.tsx           # Home — โหลดคอมโพเนนต์ Map
│       │   ├── dogs/page.tsx      # รายการสุนัขแบบการ์ด
│       │   ├── news/page.tsx      # ข่าวสาร (pagination)
│       │   ├── about/page.tsx     # เกี่ยวกับผู้จัดทำ
│       │   ├── login/admin/page.tsx
│       │   └── admin/page.tsx     # Admin dashboard
│       └── components/
│           ├── Map.tsx            # 🗺 แผนที่ฝั่งผู้ใช้ (read-only)
│           ├── AdminMap.tsx       # 🗺 แผนที่ฝั่งแอดมิน (คลิกปักหมุดได้)
│           ├── Navbar.tsx
│           └── Footer.tsx
│
└── dog_back/               # NestJS (Backend API) — repo: dogMJU_back
    ├── public/uploads/            # ไฟล์รูปที่อัปโหลด
    └── src/
        ├── main.ts                # bootstrap, CORS, limit 50mb
        ├── app.module.ts          # รวมทุก module + เชื่อม MongoDB
        ├── app.controller.ts      # GET / และ GET /seed
        ├── auth/                  # login, register, JWT guard, roles
        ├── dog/                   # CRUD สุนัข + toggle visibility
        ├── news/                  # CRUD ข่าว + pagination
        ├── about/                 # ข้อมูลผู้จัดทำ
        └── upload/                # อัปโหลดรูปด้วย Multer
```

---

## 🗺 การนำแผนที่มาใช้ (Map Implementation)

### เลือกใช้ Leaflet + Esri Satellite Tiles

แม้เอกสาร requirement ตั้งต้นจะระบุว่าใช้ Google Maps แต่ระบบที่พัฒนาจริงเลือกใช้ **Leaflet ร่วมกับ react-leaflet** และดึงภาพแผนที่จาก **Esri ArcGIS World Imagery** ด้วยเหตุผล:

| ประเด็น | Leaflet + Esri | Google Maps JS API |
|---------|----------------|--------------------|
| API Key | ❌ ไม่ต้องใช้ | ✅ ต้องใช้ + ผูกบัตรเครดิต |
| ค่าใช้จ่าย | ฟรี | คิดเงินตามจำนวน map load |
| License | โอเพนซอร์ส (BSD-2) | Proprietary |
| ความยืดหยุ่นของหมุด | สูง (ใช้ HTML/CSS ได้เต็มที่ผ่าน `divIcon`) | จำกัดกว่า |
| ขนาด bundle | เล็ก (~40 KB) | ใหญ่กว่า |

เนื่องจากเป็นโปรเจกต์การศึกษาที่ไม่มีงบประมาณ การหลีกเลี่ยงการผูก API Key กับบัตรเครดิตจึงเป็นข้อได้เปรียบสำคัญ

### 1. การแก้ปัญหา SSR ของ Next.js

Leaflet เรียกใช้อ็อบเจกต์ `window` โดยตรง ซึ่งไม่มีอยู่ตอน Server-Side Rendering จึงต้องปิด SSR ด้วย `next/dynamic`:

```tsx
// src/app/page.tsx
const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => <div>Loading University Map...</div>,
});
```

พร้อมกับแก้ปัญหา path ของไอคอนเริ่มต้นที่ Leaflet หาไม่เจอเมื่อผ่าน bundler:

```tsx
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  // ...
});
```

### 2. ชั้นแผนที่ (Tile Layers)

ซ้อน 2 ชั้นเพื่อให้ได้ผลลัพธ์แบบ **Hybrid Satellite** (ภาพถ่ายดาวเทียม + ชื่อสถานที่):

```tsx
{/* ชั้นที่ 1: ภาพถ่ายดาวเทียม */}
<TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />

{/* ชั้นที่ 2: ชื่อสถานที่ / ขอบเขต (โปร่งแสง 80%) */}
<TileLayer
  url="https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
  opacity={0.8}
/>
```

> 📌 สังเกตว่า URL ของ Esri ใช้รูปแบบ `{z}/{y}/{x}` (Y มาก่อน X) ซึ่งต่างจาก OpenStreetMap ที่ใช้ `{z}/{x}/{y}`

### 3. จุดศูนย์กลางแผนที่

```tsx
const position: [number, number] = [18.895318, 99.014299]; // มหาวิทยาลัยแม่โจ้
<MapContainer center={position} zoom={16} attributionControl={false} />
```

ระดับ `zoom = 16` คือระยะที่เห็นอาคารในมหาวิทยาลัยได้ชัดเจนพอดี

### 4. หมุดแบบกำหนดเองตามประเภทสุนัข

ใช้ `L.divIcon()` สร้างหมุดจาก HTML/CSS แทนการใช้ไฟล์รูป ทำให้เปลี่ยนสีตาม `status` ได้ทันที:

```tsx
const createCustomIcon = (status: string) => {
  let color = '#2E7D32';                       // friendly
  if (status === 'wary')   color = '#FBC02D';  // wary
  if (status === 'danger') color = '#D32F2F';  // danger

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color:${color}; width:18px; height:18px;
             border-radius:50%; border:3px solid white;
             box-shadow:0 0 8px rgba(0,0,0,0.4);"></div>`,
    iconSize:   [18, 18],
    iconAnchor: [9, 9],
    popupAnchor:[0, -10],
  });
};
```

### 5. Popup รายละเอียดสุนัข

เมื่อคลิกหมุดจะเปิด `<Popup>` แสดง: รูปสุนัข, ชื่อ, badge ประเภท, เพศ, สถานะวัคซีน, ลักษณะนิสัย, คำอธิบาย และชื่อสถานที่ที่พบเจอ

### 6. ฟีเจอร์เสริมบนแผนที่

| ฟีเจอร์ | การทำงาน |
|---------|----------|
| **ปุ่มดึงแผนที่กลับ** | ใช้ hook `useMap()` แล้วเรียก `map.flyTo(center, 16, { duration: 1.2 })` เพื่อบินกลับมาที่มหาวิทยาลัยแบบนุ่มนวล |
| **Legend (คำอธิบายสัญลักษณ์)** | การ์ดมุมซ้ายล่าง ย่อ/ขยายได้ และ **ย่ออัตโนมัติเมื่อหน้าจอ < 768px** |

### 7. แผนที่ฝั่งแอดมิน — ปักหมุดด้วยการคลิก

`AdminMap.tsx` เพิ่มความสามารถในการรับพิกัดจากการคลิก โดยใช้ hook `useMapEvents()`:

```tsx
function MapClickEvent({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}
```

พิกัดที่ได้จะถูกเก็บใน state `selectedCoords` แสดงเป็นหมุดสีชมพู `#F25F7D` และถูกส่งไปพร้อมฟอร์มตอนบันทึก:

```tsx
location: {
  lat: selectedCoords?.lat ?? editingDog.location?.lat ?? 18.895318,
  lng: selectedCoords?.lng ?? editingDog.location?.lng ?? 99.014299,
  name: ...,
  visible: ...,
}
```

นอกจากนี้หมุดที่ถูก **ปิดการแสดงผล** (`visible: false`) จะแสดงแบบจางลง (`opacity: 0.4`) เฉพาะในหน้าแอดมิน เพื่อให้ผู้ดูแลเห็นว่ามีหมุดอยู่แต่ผู้ใช้ทั่วไปมองไม่เห็น

### 8. การไหลของข้อมูลแผนที่

```
Admin คลิกบนแผนที่
      ↓  useMapEvents → { lat, lng }
   ฟอร์มข้อมูลสุนัข
      ↓  POST/PUT /dog  (Bearer token)
   MongoDB: dogs.location { lat, lng, name, visible }
      ↓
หน้า Home: GET /dog?visible=true
      ↓  กรองเฉพาะ location.visible === true
   Leaflet Marker (สีตาม status) + Popup
```

---

## 🗃 โครงสร้างข้อมูล (Data Model)

### Collection: `dogs`

```ts
{
  name: string;                    // required — ชื่อสุนัข
  breed: string;                   // สายพันธุ์
  gender: 'Male' | 'Female';       // required
  vaccinated: boolean;             // required, default false
  status: 'friendly' | 'wary' | 'danger';  // required — ใช้กำหนดสีหมุด
  personality: string;             // required — ลักษณะนิสัย
  description: string;             // คำอธิบายเพิ่มเติม
  image: string;                   // required — URL หรือ /public/uploads/xxx.png
  location: {
    lat: number;                   // required — ละติจูด
    lng: number;                   // required — ลองจิจูด
    name: string;                  // required — ชื่อบริเวณ เช่น "หน้าสำนักหอสมุด"
    visible: boolean;              // default true — แสดงบนแผนที่ผู้ใช้หรือไม่
  };
  createdAt / updatedAt            // timestamps อัตโนมัติ
}
```

### Collection: `news`

```ts
{
  title: string;
  content: string;
  image: string;
  category: 'Health Update' | 'Technology' | 'Community';
  date: Date;
  views: number;
}
```

### Collection: `abouts`

```ts
{
  description: string;
  teamMembers: [{ name, role, studentId, image }];
}
```

### Collection: `users`

```ts
{
  username: string;                // unique, indexed
  password: string;                // bcrypt hash
  role: 'admin' | 'staff';         // default 'staff'
}
```

---

## 🔌 API Endpoints

Base URL: `http://localhost:3001` (dev) — 🔒 = ต้องแนบ `Authorization: Bearer <token>`

### ทั่วไป

| Method | Endpoint | รายละเอียด |
|--------|----------|-----------|
| `GET` | `/` | Health check |
| `GET` | `/seed` | ⚠️ ล้างและใส่ข้อมูลตัวอย่าง (สุนัข 4 ตัว, ข่าว 3 รายการ, About) |

### Dogs

| Method | Endpoint | รายละเอียด |
|--------|----------|-----------|
| `GET` | `/dog` | ดึงรายการทั้งหมด — query: `?visible=true` `?status=friendly` `?search=คำค้น` |
| `GET` | `/dog/:id` | ดึงรายตัว |
| `POST` | `/dog` 🔒 | เพิ่มสุนัข |
| `PUT` | `/dog/:id` 🔒 | แก้ไข |
| `PATCH` | `/dog/:id/visibility` 🔒 | สลับเปิด/ปิดการแสดงหมุดบนแผนที่ |
| `DELETE` | `/dog/:id` 🔒 | ลบ (ลบไฟล์รูปใน `/public/uploads` ให้อัตโนมัติด้วย) |

### News

| Method | Endpoint | รายละเอียด |
|--------|----------|-----------|
| `GET` | `/news` | query: `?page=1&limit=10&category=&search=` → `{ data, total, pages }` |
| `GET` | `/news/:id` | ดึงรายการเดียว |
| `POST` / `PUT` / `DELETE` | `/news` 🔒 | จัดการข่าว |

### About / Upload / Auth

| Method | Endpoint | รายละเอียด |
|--------|----------|-----------|
| `GET` | `/about` | ข้อมูลผู้จัดทำ |
| `PUT` | `/about` 🔒 | แก้ไขข้อมูลผู้จัดทำ |
| `POST` | `/upload` 🔒 | อัปโหลดรูป (`multipart/form-data`, field `file`) → `{ url, filename }` |
| `POST` | `/auth/login` | เข้าสู่ระบบ → `{ token, user }` |
| `POST` | `/auth/register` 🔒 admin | สร้างผู้ใช้ใหม่ |
| `GET` | `/auth/users` 🔒 admin | รายชื่อผู้ใช้ |
| `DELETE` | `/auth/users/:id` 🔒 admin | ลบผู้ใช้ |

---

## 🔐 ระบบ Authentication

- ใช้ **JWT** ลงนามด้วย `JWT_SECRET` อายุโทเค็น **7 วัน**
- รหัสผ่านเก็บเป็น **bcrypt hash** (salt rounds = 10) ไม่เก็บ plain text
- `AuthGuard` ตรวจ header `Authorization: Bearer <token>` และผูกกับ `@Roles('admin')` ผ่าน `Reflector` เพื่อจำกัดสิทธิ์ระดับ endpoint
- มี 2 บทบาท: `admin` (จัดการผู้ใช้ได้) และ `staff` (จัดการเนื้อหาได้อย่างเดียว)
- **Auto-seed admin**: ตอนเซิร์ฟเวอร์สตาร์ต ถ้ายังไม่มี user ในระบบเลย จะสร้างบัญชีแอดมินจาก `SEED_ADMIN_USERNAME` / `SEED_ADMIN_PASSWORD` ให้อัตโนมัติ

---

## 🚀 การติดตั้งและรันโปรเจกต์

### ความต้องการของระบบ

- Node.js 20 ขึ้นไป
- npm
- MongoDB Atlas account (หรือ MongoDB local)

### Backend

```bash
cd dog_back
npm install
# สร้างไฟล์ .env (ดูหัวข้อถัดไป)
npm run start:dev      # โหมดพัฒนา (watch mode) → http://localhost:3001
```

ครั้งแรกเรียก `http://localhost:3001/seed` หนึ่งครั้ง เพื่อใส่ข้อมูลตัวอย่าง

### Frontend

```bash
cd dog_front
npm install
# สร้างไฟล์ .env.local
npm run dev            # → http://localhost:3000
```

### คำสั่งอื่น ๆ

```bash
npm run build          # build production (ทั้งสองฝั่ง)
npm run start:prod     # รัน backend จาก dist/ (ใช้บน Render)
npm run lint           # ESLint + Prettier
npm run test           # Jest (backend)
```

---

## 🔑 Environment Variables

### `dog_back/.env`

```env
PORT=3001
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/dog_mju?retryWrites=true&w=majority
JWT_SECRET=<ใส่ค่าสุ่มยาว ๆ>
SEED_ADMIN_USERNAME=<ชื่อผู้ใช้แอดมินเริ่มต้น>
SEED_ADMIN_PASSWORD=<รหัสผ่านแอดมินเริ่มต้น>
```

### `dog_front/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

> ⚠️ ไฟล์ `.env` ถูก ignore ไว้ใน `.gitignore` แล้ว **ห้าม commit ขึ้น Git** เด็ดขาด
> ถ้าไม่ตั้ง `JWT_SECRET` ระบบจะ fallback ไปใช้ค่า default ที่ hardcode ไว้ในโค้ด ซึ่ง **ไม่ปลอดภัยสำหรับ production**

---

## 📦 การ Deploy

| ส่วน | บริการ | การตั้งค่า |
|------|--------|-----------|
| Backend | Render (Node, Singapore) | Build: `npm install && npm run build` · Start: `npm run start:prod` |
| Database | MongoDB Atlas | Network Access ต้องเปิด `0.0.0.0/0` เพราะ Render free ไม่มี Static IP |

ต้องตั้ง Environment Variables ทั้งหมดข้างต้นในหน้า **Environment** ของ Render ด้วย (ไฟล์ `.env` ไม่ถูกอัปโหลดขึ้น Git)

### ⚠️ ปัญหาที่พบบ่อย

| อาการ | สาเหตุ | วิธีแก้ |
|-------|--------|--------|
| Render ขึ้น **Failed service** | ต่อ MongoDB ไม่ได้ → NestJS bootstrap ล้มเหลว → process ตาย | ตรวจ log ที่ Render ก่อนเสมอ |
| `MongoServerError: bad auth` | รหัสผ่าน database user ใน `MONGODB_URI` ไม่ถูกต้อง / user ถูกลบ | Atlas → **Database Access** → รีเซ็ตรหัสผ่าน แล้วอัปเดต env ทั้งที่เครื่องและที่ Render |
| `MongooseServerSelectionError` (timeout) | IP ไม่อยู่ใน allowlist หรือ cluster ถูก pause | Atlas → **Network Access** เพิ่ม `0.0.0.0/0` · cluster ฟรี (M0) จะถูก pause อัตโนมัติเมื่อไม่ใช้งาน 60 วัน ให้กด Resume |
| รูปที่อัปโหลดหายหลัง redeploy | Render free ใช้ ephemeral filesystem | ย้ายไปใช้ object storage (Cloudinary / S3) หรือ Render Persistent Disk |
| แผนที่ไม่ขึ้น / error `window is not defined` | ลืมปิด SSR | ต้อง import ผ่าน `dynamic(..., { ssr: false })` เสมอ |

---

## 👥 ผู้จัดทำ

โปรเจกต์รายวิชา **MIS** — สาขาเทคโนโลยีสารสนเทศ คณะวิทยาศาสตร์ มหาวิทยาลัยแม่โจ้
ข้อมูลทีมผู้พัฒนาแก้ไขได้จากหน้า Admin → About และแสดงผลที่หน้า `/about`

## 🙏 เครดิต

- แผนที่: [Leaflet](https://leafletjs.com/) · [react-leaflet](https://react-leaflet.js.org/)
- ภาพถ่ายดาวเทียม: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP และ GIS User Community
