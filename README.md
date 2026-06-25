# 🌟 Vastram by Deva - Premium Classic Clothing Store

Vastram by Deva is a premium, high-end online boutique website specializing in fine Indian ethnic wear (sarees). This site is designed with a classic, royal aesthetic using deep burgundy, champagne silk background, and golden accents, mirroring luxury ethnic wear brands.

It runs **100% client-side with zero server or database hosting costs**, making it **completely free** to host, scale, and maintain forever!

---

## ✨ Features & Architecture

### 1. 100% Free Persistent Catalog (`IndexedDB`)
Unlike standard `localStorage` (which is limited to 5MB and can only store basic text strings), **Vastram by Deva** utilizes **IndexedDB** in the browser. 
- Allows hundreds of megabytes of reliable local database storage.
- Admin can upload custom high-resolution saree images and MP4 video showcasing clips directly from their device.
- All product entries, settings, and media assets are stored persistently inside the browser database.

### 2. High-Performance Client-Side Image Optimization
To keep the database lightweight and ensure the catalog loads instantly, `app.js` includes a **canvas-based JPEG compressor/resizer**. 
- Proportinately downscales heavy camera files to a web-optimized grid layout.
- Limits files to high-fidelity ~100KB images automatically on upload.

### 3. WhatsApp Direct Order Checkout
Ditch expensive, complex checkout pipelines and transaction fees! 
- Customers browse sarees, read fabric details, add items to their shopping bag, and proceed to checkout.
- Clicking **Confirm Order** compiles their complete delivery coordinates and product checklist into a beautifully spaced WhatsApp order invoice.
- Auto-redirects the buyer directly to **Deva's WhatsApp Business phone number** (which can be configured instantly in the Admin Settings tab).

### 4. Interactive Visual Media Modals
- High-fidelity Quick-View modals with support for picture arrays and embedded product videos.
- Video plays seamlessly inside the popups so clients can see the drape and zari sparkle of the silk fabric!

### 5. Staff Administration Console
- Secure passcode protection block.
- Dashboard stats outlining active sarees and categories count.
- Easy Add / Edit / Delete listings forms featuring drag-and-drop file inputs.
- Configurable business coordinates (WhatsApp number, admin passcodes).
- Factory reset switch to clear catalog and restore premium default items.

---

## 🚀 How to Run Locally

You can launch and preview the store instantly without any complex build tools or dependencies:

1. **Simply double-click the `index.html` file** or open it inside Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari.
2. For the absolute best performance (and to enable IndexedDB to load flawlessly), run a quick local server. If you have VS Code, simply right-click and open with **Live Server**, or run via command line:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using NodeJS
   npx serve .
   ```
3. Open `http://localhost:8000` in your web browser.

---

## 🔒 Accessing the Admin Console

1. Scroll to the bottom footer of the homepage.
2. Click on the **Staff Admin Console** link in the bottom-right corner.
3. Enter the default passcode: **`deva123`**
4. You will be redirected to the secure **Vastram Administration Portal**!
5. Here, you can:
   - Add new sarees with local image files and video showcase files.
   - Edit or delete current active saree listings.
   - **Important:** Input your own active WhatsApp Business phone number in the Settings card (input country code first, e.g., `919876543210` for India, without any space or symbols) so checkout inquiries route directly to your phone.

---

## 🌐 Deploying to the Web for 100% Free

Since this is a high-performance static web application, you can deploy it to the internet completely free in under 5 minutes:

### Option A: GitHub Pages (Recommended)
1. Initialize a Git repository in this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit Vastram by Deva"
   ```
2. Create a new repository on GitHub and link it:
   ```bash
   git remote add origin YOUR_REPOSITORY_URL
   git push -u origin main
   ```
3. Go to your repository settings on GitHub, navigate to **Pages**, select **Deploy from branch** under Build and deployment, and select **main / (root)**. Click **Save**.
4. Your beautiful storefront will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/` absolutely free!

### Option B: Netlify
1. Go to [Netlify](https://www.netlify.com/) and log in (completely free).
2. Click **Add new site > Deploy manually**.
3. Simply **drag and drop** this entire project directory into the upload box.
4. Netlify will build your site and give you a public URL in 10 seconds!

---

## 🎨 Premium Classic Design Guidelines

- **Primary Shade (Deep Burgundy):** `#4A0E17` representing traditional Indian vermillions, kumkuma, and premium bridal silk borders.
- **Secondary Shade (Champagne Gold):** `#8A6D3B` and `#D4AF37` symbolizing antique gold zari embroidery threads.
- **Background Shade (Silk Ivory):** `#FAF7F2` offering an airy, delicate, and modern backdrop which makes colorful ethnic wear images pop beautifully.
- **Serif Font (Playfair Display):** Imparts a vintage, classical, luxury catalog feel.
- **Sans Font (Inter):** High-readability clean font for sizing tables, item counts, and functional buttons.
