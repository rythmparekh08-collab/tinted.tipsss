# Tinted Tipss ✨
### Modern, Clean & Feminine E-Commerce & Portfolio Website
**Boutique Nail Art & Custom Press-On Brand | Mumbai, India**  
*Founded by Krupa Solanki*

---

## 🎀 Brand Identity & Visual Aesthetics
- **Aesthetic Tone**: Coquette chic, Pinterest-aesthetic, soft-glam, warm, and youthful.
- **Palette**: Soft blush pinks, pastel lavender, warm beige/nude, rose gold accents, creamy off-white, and deep cherry/wine for subtle contrast.
- **Styling Elements**: Polaroid-frame photo cards with washi tape accents, delicate line-art bows, micro sparkles, and warm ambient lighting.
- **Typography**: Calligraphic header fonts (`MonteCarlo`, `Pinyon Script`, `Playfair Display`, `Alex Brush`) paired with modern, airy sans-serif body text (`Plus Jakarta Sans`).

---

## 💅 Minimized Budget-Friendly Pricing Structure

### 🎀 Press-On Nails Bundle Matrix:
- **1 Pair:** ₹250
- **2 Pairs:** ₹450 *(Save ₹50!)*
- **3 Pairs:** ₹700 *(Save ₹50 more!)*
- *Automatic bundle calculation in the shopping bag*
- Every set includes a full complimentary prep kit (waterproof jelly tabs, salon nail glue, mini buffer, and cuticle stick).

### 💅 In-Studio Salon Rates:
- **Gel Polish on Natural Nails:** ₹199
- **Temporary Soft Extensions:** ₹299
- **Full Set Acrylic Extensions:** ₹499
- **Coquette 3D Bows & Charms Art:** ₹99+
- **Glazed Donut & Chrome Finish:** ₹99
- **Safe Gel Removal & Keratin Care:** ₹99

---

## 🔐 Dedicated Admin Portal (`admin.html`)

Locked with a username & password authentication wall for Krupa Solanki:

### 🔑 Default Credentials:
- **URL:** [http://localhost:8000/admin.html](http://localhost:8000/admin.html)
- **Username:** `krupa` *(or `admin`)*
- **Password:** `tintedtips@2026` *(or `admin123`)*

### 📊 Features in Admin Portal:
1. **Appointment List (📅):**
   - View all client appointments (Client name, phone, service, date, time slot, shape, length).
   - Filter by status (`Pending Confirmation`, `Confirmed`, `Completed`, `Cancelled`).
   - One-click **WhatsApp Confirm** button that opens a pre-composed confirmation message for the client.
   - Status toggle dropdown to mark appointments as Confirmed or Completed.
   - "+ New Appointment" modal for recording walk-in clients.
2. **Registered Customers List (👥):**
   - Full client directory with WhatsApp contacts, locations (Bandra, Juhu, Colaba, etc.), and saved nail sizing profiles (standard or custom mm).
   - Total appointments and orders history.
   - "+ Register New Client" modal.
3. **Press-On Orders (🛍️):**
   - View orders and bundle breakdowns (1 Pair @ ₹250, 2 Pairs @ ₹450, 3 Pairs @ ₹700).
   - Order tracking status.
4. **Live Synchronization:**
   - Appointments and custom orders booked on `index.html` automatically save and appear in this admin portal in real-time via local storage!

---

## 🚀 How to Run & View

### 1. View Storefront:
- **URL:** [http://localhost:8000](http://localhost:8000)
- Or double-click [`open-website.bat`](file:///c:/Users/rythm/OneDrive/Desktop/Tinted%20Tips/open-website.bat)

### 2. View Admin Portal:
- **URL:** [http://localhost:8000/admin.html](http://localhost:8000/admin.html)
- Or click the **"Admin 🔐"** link in the sticky header or footer.

### 3. Restart Local Server:
If you restart your computer, double click [`start-server.bat`](file:///c:/Users/rythm/OneDrive/Desktop/Tinted%20Tips/start-server.bat).

---

## 📁 Project Directory
```
Tinted Tips/
├── index.html              # Main customer storefront
├── admin.html              # Protected Admin Portal for Krupa
├── open-website.bat        # One-click browser opener
├── start-server.bat        # Local server starter
├── css/
│   └── style.css           # Coquette chic CSS design system
├── js/
│   ├── products.js         # Products catalog & in-studio services data
│   └── app.js              # Bundle pricing, cart, modals, & admin sync
├── assets/
│   └── images/             # Bespoke studio photography assets
└── README.md
```
