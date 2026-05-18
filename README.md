# Najmat Al Hudood - Multi-Tenant Enterprise Architecture Planner

Welcome to the official **Najmat Al Hudood SaaS Architecture Planner**! This interactive webpage is a state-of-the-art interactive visualization designed to demonstrate a high-performance **Single-Codebase, Multi-Tenant SaaS platform** for the owner. 

It provides an immediate, visually stunning way to prove two critical engineering principles:
1. **100% Code Reusability:** Proves that the core application code is completely shared and reused across the different business units without duplication.
2. **Absolute Database Isolation:** Proves that customer data and transactions are physically separated and isolated inside dedicated, walled-garden PostgreSQL containers.

---

## 📂 Project Structure

The architecture planner is comprised of three core frontend files, fully decoupled and built using clean, high-performance vanilla web standards:
- **[index.html](file:///c:/Users/msala/Data/app_store/Najmat_Al_Hudood/index.html):** Defines the structural component layers, layout flow, and integrated interactive sidebars.
- **[styles.css](file:///c:/Users/msala/Data/app_store/Najmat_Al_Hudood/styles.css):** Tailors the aesthetic design, custom typography (Google Fonts 'Outfit' and 'JetBrains Mono'), glassmorphism container panels, pulsing vector SVG connection lines, and print stylesheets optimized for A4 Landscape.
- **[script.js](file:///c:/Users/msala/Data/app_store/Najmat_Al_Hudood/script.js):** Coordinates interactive intelligence, theme toggles, dynamic 16:9 canvas calculations, and deep-dive technical explanations inside the explorer panel.

---

## 🌟 Visual Layout & Features

The planner renders a **16:9 widescreen presentation canvas** designed to fit beautifully on any boardroom projector or high-resolution screen. 

### 1. Global Traffic Layer (Top)
- **Component:** **[ GLOBAL TRAFFIC & SECURITY ] NGINX Reverse Proxy / SSL**
- **Styling:** Charcoal grey / dark blue card with white bold text, pulsing green gateway status, and built-in edge security details.
- **Role:** Handles SSL termination and inspects host headers (`*.wholesale.*`, `*.construction.*`, `*.tours.*`) to route requests downstream.

### 2. The 3 Enterprise Containers (Middle Row)
Three massive container cards arranged side-by-side representing separate Docker instances running the identical core Django codebase:
* **Container 1 (Teal Accent):** Chicken Wholesale Division
* **Container 2 (Orange/Amber Accent):** Construction Projects Core
* **Container 3 (Green/Emerald Accent):** Tours, Hajj & Umrah Core

Within **EACH** container, two distinct rectangular compartments illustrate the multi-tenant decoupling:
- **Upper Box (Shared Apps Core):** Displays the identical light-gray box showing **Auth & User Roles, HR & Payroll, Finance & Accounting, and Fleet Management**. Hovering or clicking this highlights all three cores simultaneously to visually prove maximum code reuse.
- **Lower Box (Industry Vertical App):** Color-coded box housing the enhanced business-specific logic:
  - **📦 Chicken Wholesale Core:**
    - **Procurement & Stores:** Requisitions raw poultry stock at wholesale prices, keeping records of physical store layouts and capacities.
    - **Rented Delivery Fleet:** Manages transport operations utilizing hired carrier vehicles, tracking fixed lease rent schedules for each delivery car.
    - **Cold-Chain & Cold Room Monitor:** Real-time temperature sensors in rented shipping containers with automated safety checks.
    - **Quality & HACCP Compliance:** Integrated food safety checklist and audit logs.
    - **Wholesale Order CRM:** Custom customer accounts, bulk billing logs, and payment terms.
  - **🏗️ Construction Core:**
    - **Project Milestones & Gantt:** Project schedules, task timelines, and structural benchmark tracking.
    - **Subcontractor Verification Logs:** Subcontractor profiles, credentials, insurance validations, and timesheets.
    - **Material Supply Requisitions:** Order sheets and delivery tracking for heavy steel, wood, and concrete supply.
    - **Machinery Lease & Rentals:** Asset tracking, lease terms, and dispatch grids for cranes, bulldozers, and scaffolding.
    - **OSHA Safety & Site Inspections:** Site audit forms, hazard reporting, and regulatory compliance logs.
  - **🕋 Tours & Hajj Operations:**
    - **Port Transit (Airport/Seaport):** Pilgrim arrival shuttle tracking, border check coordinates, customs logs, and baggage tags.
    - **Hotel Bookings & Room Allocations:** Automated pilgrim allocation to dynamic rooming boards in Makkah and Madinah hotel blocks.
    - **Pilgrim Catering & Meal Feeding:** Dynamic catering ledgers, meal preparation checklists, and dietary tracking in hotels and Mina field camps.
    - **Holy Journey Tracker:** Directs group guides, safety schedules, and routes between Makkah, Madinah, Mina, Arafat, and Muzdalifah.
    - **High-Volume Bus Transit Scheduling:** Central dispatch controller managing transport fleets during Hajj peaks.

### 3. Isolated Database Layer (Lower Middle)
- **Component:** Three PostgreSQL **Cylinder Nodes** (DB 1, DB 2, DB 3).
- **Styling:** Three-dimensional database vector cylinders colored to match their corresponding Django containers above them.
- **Role:** Strict isolated database containers that physically separate tenant data to guarantee absolute privacy.

### 4. Consolidated Reporting Layer (Bottom)
- **Component:** **📊 EXECUTIVE POWER BI DASHBOARD**
- **Styling:** Solid gold-yellow corporate card with a clean glossy layout and rotating light reflection animations.
- **Role:** The analytical reporting hub that aggregates double-entry ledger audits, vehicle assets, and overall company ROI metrics without compromising transactional performance.

---

## 🕹️ Interactive Controls (Header Bar)

The header provides high-tech control panels to adapt the tool to any presentation style:
1. **Theme Switcher (`Light Blueprint` / `Dark Theme`):**
   - **Light Blueprint:** A crisp, ultra-clean engineering schematic on a light-gray radial dot-grid matrix.
   - **Dark Theme:** A highly futuristic cyber blueprint with neon teal/orange/green highlights, glowing vector paths, and deep slate/dark-glass backgrounds.
2. **Live Flow Toggle (`Live Flow`):** Animates/pauses the streaming traffic flow dots moving down the connector lines.
3. **Fit Screen:** Automatically scales the virtual `1600x900` whiteboard to fit the browser viewport perfectly using CSS transformations, keeping lines razor-sharp at any resolution.
4. **A4 Widescreen Print:** Formats the layout into print-ready proportions and invokes the browser print/PDF-save dialog, perfectly sized for landscape printing.

---

## 🚀 How to Launch and Present

1. Locate the file on your local machine: 
   `c:\Users\msala\Data\app_store\Najmat_Al_Hudood\index.html`
2. Double-click the `index.html` file to open it in **Chrome, Edge, Firefox, or Safari**.
3. **Presenting to the Owner:**
   - Turn on **Dark Theme** for a stunning, high-tech cyber blueprint visual.
   - Hover over the **Shared Apps Core** box to show all three cores glowing blue together, illustrating code reusability.
   - Click **Container 1 (Wholesale)** or **Container 3 (Tours & Hajj)** to dim the rest of the canvas and make its dedicated pipeline glow, proving database isolation.
   - Click the **Power BI Dashboard** to show the yellow ingestions and explain consolidated auditing.
4. **Saving to PDF / Printing:**
   - Click **A4 Widescreen Print** in the header.
   - Set the destination to "Save as PDF" or select your printer.
   - Ensure the layout is set to **Landscape** and backgrounds are enabled. It will render as a perfect A4 landscape slide!
