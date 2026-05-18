/* ==========================================================================
   Najmat Al Hudood - Multi-Tenant Architecture JS Interaction Core
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const workspace = document.querySelector('.workspace');
    const canvasScaler = document.getElementById('canvas-scaler');
    const canvas = document.getElementById('architecture-canvas');
    const detailsPanel = document.getElementById('details-panel');
    const panelContent = document.getElementById('panel-content');
    const closePanelBtn = document.getElementById('close-panel');
    
    // Control Buttons
    const btnTheme = document.getElementById('btn-theme');
    const btnInteractive = document.getElementById('btn-interactive');
    const btnZoomFit = document.getElementById('btn-zoom-fit');
    const btnPrint = document.getElementById('btn-print');

    // State Variables
    let isDarkTheme = false;
    let isLiveFlowActive = true;
    let isFitToScreen = true;
    let activeHighlight = null; // 'wholesale', 'construction', 'tours', 'shared-core', 'nginx', 'powerbi'

    // Initialize Canvas Flow State
    canvas.classList.add('active-flow');

    /* ==========================================================================
       1. Dynamic Widescreen Scaling System
       ========================================================================== */
    function resizeCanvas() {
        if (document.body.classList.contains('print-mode')) return;
        
        if (!isFitToScreen) {
            canvas.style.transform = 'scale(1)';
            return;
        }

        const workspaceWidth = workspace.clientWidth - 40; // 20px padding each side
        const workspaceHeight = workspace.clientHeight - 40;
        
        const scaleX = workspaceWidth / 1600;
        const scaleY = workspaceHeight / 900;
        
        // Scale to fit the smaller dimension (maintaining 16:9 widescreen ratio)
        const scale = Math.min(scaleX, scaleY);
        
        // Apply transform to center it beautifully
        canvas.style.transform = `scale(${scale})`;
    }

    // Set up Resize Listeners
    window.addEventListener('resize', resizeCanvas);
    
    // Initial scale call with brief delay for browser layout calculation
    setTimeout(resizeCanvas, 100);

    /* ==========================================================================
       2. Sidebar Content Definition Database
       ========================================================================== */
    const detailData = {
        'wholesale': {
            title: 'Django App Container 1',
            subtitle: 'Wholesale Poultry & Fleet Core',
            tag: 'tenant_wholesale',
            color: 'var(--color-teal-accent)',
            icon: 'fa-solid fa-boxes-packing',
            summary: 'Powers all procurement, store sales, cold storage, and logistics operations for the poultry wholesale division.',
            details: [
                { sec: 'Deployment Spec', text: 'Independent Docker Container running a gunicorn worker pool, configured to limit resource caps to 2 vCPU and 4GB RAM to prevent single-tenant traffic spikes from impacting other verticals.' },
                { sec: 'Routing Hostname', text: '<code>wholesale.najmatalhudood.sa</code>' },
                { sec: 'Custom Business Logic', text: '<strong>Procurement & Stores:</strong> Requisitions raw poultry stock at optimized wholesale prices, keeping records of physical store layouts and capacities.<br><strong>Rented Fleet Logistics:</strong> Directs delivery transport operations utilizing hired carrier vehicles, automatically calculating fixed lease rent payroll payouts for each car.<br><strong>Cold Room Monitor & CRM:</strong> Real-time temperature threshold audits linked to CRM order logs, issuing prompt warnings if cold rooms cross safety limits.' }
            ],
            stack: ['Django 5.x', 'Docker', 'Gunicorn', 'Celery Workers']
        },
        'construction': {
            title: 'Django App Container 2',
            subtitle: 'Construction Company Core',
            tag: 'tenant_construction',
            color: 'var(--color-orange-accent)',
            icon: 'fa-solid fa-trowel-bricks',
            summary: 'Drives commercial contracting, subcontractor management, Gantt project benchmarks, heavy equipment leasing, and field safety inspections.',
            details: [
                { sec: 'Deployment Spec', text: 'Isolated Docker Container using standard worker replicas. Scaled standard resource allocations (2 vCPU, 4GB RAM) for steady construction operations.' },
                { sec: 'Routing Hostname', text: '<code>construction.najmatalhudood.sa</code>' },
                { sec: 'Custom Business Logic', text: '<strong>Project Gantt & Milestones:</strong> Real-time structural checkpoints, architectural milestones, and engineering phase verification.<br><strong>Subcontractor Logs:</strong> Contractor profiles, certified credentials, tax verification records, and hourly timesheet validations.<br><strong>Machinery Leases & OSHA:</strong> Equipment lease rental scheduler (cranes, excavators) and integrated mobile field inspection compliance tools.' }
            ],
            stack: ['Django 5.x', 'Docker', 'Redis Cache', 'PostgreSQL client']
        },
        'tours': {
            title: 'Django App Container 3',
            subtitle: 'Tours, Hajj & Umrah Operations',
            tag: 'tenant_tours',
            color: 'var(--color-green-accent)',
            icon: 'fa-solid fa-kaaba',
            summary: 'Handles massive pilgrim groups during high Hajj and Umrah seasons, coordinating airport/seaport gateways, hotel reservations, food catering, and bus dispatches.',
            details: [
                { sec: 'Deployment Spec', text: 'Dynamic Docker container with custom autoscaling triggers (1 to 5 replicas) to gracefully handle high seasonal influxes during Hajj and Ramadan periods.' },
                { sec: 'Routing Hostname', text: '<code>tours.najmatalhudood.sa</code>' },
                { sec: 'Custom Business Logic', text: '<strong>Transit Gateways (Airport/Seaport):</strong> Automated border transit logs, airport shuttle coordination, luggage tags, and arrival manifest tracking.<br><strong>Hotel Booking & Catering:</strong> Dynamic bed allocations in Makkah/Madinah hotel blocks, dynamic rooming grids, and full pilgrim catering/dietary meal scheduling.<br><strong>Holy Journey & Bus Dispatch:</strong> Fleet controllers managing transport groups between Makkah, Madinah, Mina, Arafat, and Muzdalifah during Hajj peaks.' }
            ],
            stack: ['Django 5.x', 'Docker', 'Autoscaling Replicas', 'Nginx Cache']
        },
        'db-wholesale': {
            title: 'Database Instance 1',
            subtitle: 'Isolated PostgreSQL: Wholesale',
            tag: 'db_wholesale',
            color: 'var(--color-teal-accent)',
            icon: 'fa-solid fa-database',
            summary: 'Strictly isolated relational database storing poultry wholesale transactions, warehouse manifests, and customer logs.',
            details: [
                { sec: 'Security Paradigm', text: 'Walled-garden network isolation inside the Docker network. The database accepts connections <em>only</em> from the Wholesale Container (IP: 10.0.5.12) via a secure internal subnet.' },
                { sec: 'Schema Separation', text: 'Physical container isolation (separate storage volumes). No cross-database queries or links exist, ensuring 100% tenant data privacy compliance.' },
                { sec: 'Power BI Connection', text: 'Exposes a Read-Only transaction replica interface for direct dashboard ingestion, protecting transactional database speeds during peak audit hours.' }
            ],
            stack: ['PostgreSQL 16', 'Dedicated Docker Volume', 'Logical Replicas']
        },
        'db-construction': {
            title: 'Database Instance 2',
            subtitle: 'Isolated PostgreSQL: Construction',
            tag: 'db_construction',
            color: 'var(--color-orange-accent)',
            icon: 'fa-solid fa-database',
            summary: 'Relational database housing subcontractor invoices, project blueprints, payroll, and material logs.',
            details: [
                { sec: 'Security Paradigm', text: 'Networked isolation within the internal virtual bridge. Rejects all traffic unless originating from Container 2, guaranteeing full protection against unauthorized access.' },
                { sec: 'Isolation Validation', text: 'Meets strict corporate audit criteria: Tenant data is physically separated onto dynamic disk volumes, preventing mixed records or leaks.' },
                { sec: 'Data Synchronization', text: 'Scheduled incremental sync queues push asset expenditures directly to Power BI reporting nodes every 6 hours.' }
            ],
            stack: ['PostgreSQL 16', 'Docker Subnet', 'SSL/TLS Enforced']
        },
        'db-tours': {
            title: 'Database Instance 3',
            subtitle: 'Isolated PostgreSQL: Tours & Hajj',
            tag: 'db_tours',
            color: 'var(--color-green-accent)',
            icon: 'fa-solid fa-database',
            summary: 'High-performance relational database managing bus transport schedules, visa data, and pilgrim boarding logs.',
            details: [
                { sec: 'Security Paradigm', text: 'Physically separated and firewall-isolated container. Connections are encrypted and restricted to Container 3. High performance is maintained under heavy concurrent indexing.' },
                { sec: 'Volume Protection', text: 'Encrypted at-rest database storage volume containing sensitive passport and visa registries, fully compliant with national regulatory policies.' }
            ],
            stack: ['PostgreSQL 16', 'AES-256 Volume Encryption', 'B-Tree Indexing']
        },
        'shared-core': {
            title: 'Unified Codebase Framework',
            subtitle: 'Django Shared Core Architecture',
            tag: 'shared_core_code',
            color: '#38bdf8',
            icon: 'fa-solid fa-code-compare',
            summary: '<strong>PROOF OF MAXIMUM REUSABILITY:</strong> 100% of the core code is shared and reused across all three distinct businesses. The underlying codebase is completely unified.',
            details: [
                { sec: 'Shared Modules Details', text: '<strong>👤 Auth & User Roles:</strong> Unified JWT permission engines.<br><strong>💼 HR & Payroll:</strong> Shared registry for salaries, schedules, and logs.<br><strong>💵 Finance & Accounting:</strong> Identical tax ledgers and double-entry bookkeeping rules.<br><strong>🚛 Fleet Management:</strong> Unified GPS vehicle dispatch and driver logs.' },
                { sec: 'How Multi-Tenancy Works', text: 'The Django core app is compiled into a single Docker image: <code>najmat/core-app:latest</code>. During startup, custom Middleware dynamically routes database connections to DB 1, DB 2, or DB 3 depending on the incoming subdomain request (e.g. <code>wholesale.*</code> vs <code>tours.*</code>).' },
                { sec: 'The Major Advantage', text: 'Updating a feature in the HR or Finance module requires modifying a <strong>single line of code</strong>. Re-building the single image immediately deploys the update to all three businesses simultaneously, while maintaining absolute data separation at the database level!' }
            ],
            stack: ['Django Middleware', 'Unified Docker Image', 'Single Git Repository']
        },
        'nginx': {
            title: 'Global Edge Router',
            subtitle: 'NGINX Reverse Proxy & SSL Gateway',
            tag: 'nginx_proxy_layer',
            color: '#38bdf8',
            icon: 'fa-solid fa-shield-halved',
            summary: 'The secure and intelligent entry point for all incoming network traffic across Najmat Al Hudood domains.',
            details: [
                { sec: 'Load Balancing & SSL', text: 'Terminates public HTTPS (TLS 1.3) traffic at the edge. Automatically parses host headers to match incoming requests to the appropriate Docker App Container.' },
                { sec: 'Active Host Routing Rules', text: '<code>*.wholesale.najmatalhudood.sa</code> &rarr; Container 1<br><code>*.construction.najmatalhudood.sa</code> &rarr; Container 2<br><code>*.tours.najmatalhudood.sa</code> &rarr; Container 3' },
                { sec: 'Global Security Rules', text: 'Exposes rate-limiting protection to block DDoS attempts, protects admin API sub-folders, and logs audit trails for security operations.' }
            ],
            stack: ['NGINX Plus', 'Let\'s Encrypt SSL', 'HTTP/2 Enforced']
        },
        'powerbi': {
            title: 'Executive Intelligence',
            subtitle: 'Consolidated Power BI Dashboard',
            tag: 'executive_audit_bi',
            color: '#f59e0b',
            icon: 'fa-solid fa-chart-simple',
            summary: 'The consolidated analytical hub that grants executives real-time compliance oversight and operational tracking.',
            details: [
                { sec: 'Consolidated Audit Views', text: 'Direct analytical queries extract double-entry financial ledgers, subcontractor spending, and transit fleet ROI across the three businesses into a single dashboard.' },
                { sec: 'Row-Level Security (RLS)', text: 'Strict security roles: While group executives see all consolidated company values, individual department managers can only view data scoped to their specific vertical.' },
                { sec: 'Performance Protection', text: 'Connects to isolated Read Replicas of the tenant PostgreSQL databases, preventing bulky financial audits from slowing down customer-facing Django applications.' }
            ],
            stack: ['Power BI Desktop', 'DirectQuery Engine', 'Scheduled Sync Queues']
        }
    };

    /* ==========================================================================
       3. Interactive Component Highlighting Core Logic
       ========================================================================== */
    
    // Clear all focus classes from elements and wires
    function clearHighlights() {
        canvas.classList.remove('focus-active');
        canvas.classList.remove('shared-highlight-active');
        
        document.querySelectorAll('.element-node, .element-container, .database-node-wrap').forEach(el => {
            el.classList.remove('focused');
        });
        
        document.querySelectorAll('.wire, .wire-bi-dash').forEach(wire => {
            wire.classList.remove('focused');
        });
        
        activeHighlight = null;
    }

    // Populate Sidebar Panel with details
    function showDetails(key) {
        const data = detailData[key];
        if (!data) return;

        // Open details panel
        detailsPanel.classList.remove('collapsed');

        // Render HTML content
        let detailsHtml = `
            <div class="detail-card">
                <div class="header-part" style="border-color: ${data.color}">
                    <i class="${data.icon}" style="color: ${data.color}"></i>
                    <div>
                        <h3>${data.title}</h3>
                        <p style="font-weight: 600; color: ${data.color}">${data.subtitle}</p>
                    </div>
                </div>
                <span class="meta-tag" style="background-color: ${data.color}20; color: ${data.color}">${data.tag}</span>
                <p class="summary-p">${data.summary}</p>
        `;

        data.details.forEach(item => {
            detailsHtml += `
                <div class="detail-sec">
                    <h4 class="sec-title">${item.sec}</h4>
                    <p>${item.text}</p>
                </div>
            `;
        });

        detailsHtml += `
                <div class="detail-sec">
                    <h4 class="sec-title">Core Architecture Stack</h4>
                    <div class="tech-stack-pills">
        `;

        data.stack.forEach(tech => {
            detailsHtml += `
                <span class="stack-pill"><i class="fa-solid fa-circle-check" style="color: ${data.color}"></i> ${tech}</span>
            `;
        });

        detailsHtml += `
                    </div>
                </div>
            </div>
        `;

        panelContent.innerHTML = detailsHtml;
    }

    // Restore sidebar welcome message
    function resetSidebar() {
        panelContent.innerHTML = `
            <div class="welcome-content">
                <p class="guide-intro">This interactive presentation visualizes the multi-tenant setup designed for the owner of <strong>Najmat Al Hudood</strong> to demonstrate perfect code reusability alongside complete tenant database isolation.</p>
                
                <div class="tip-card">
                    <h3><i class="fa-solid fa-lightbulb"></i> Presentation Tips:</h3>
                    <ul>
                        <li><strong>Hover or Click</strong> any component on the canvas to highlight its exact traffic route and reveal technical deployment details.</li>
                        <li><strong>Highlight Code Reuse:</strong> Hover over any <em>Shared Apps Core</em> box to see how the exact same core code powers all three distinct corporate verticals.</li>
                        <li><strong>Prove Isolation:</strong> Click any tenant container to visualize the dedicated, isolated database container proving strict data privacy.</li>
                        <li><strong>Show Executive Value:</strong> Click the Power BI dashboard at the bottom to see how isolated metrics converge safely into analytical reports.</li>
                    </ul>
                </div>
                
                <div class="tech-stats">
                    <div class="stat-item">
                        <span class="stat-num">3</span>
                        <span class="stat-lbl">Docker Verticals</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-num">1</span>
                        <span class="stat-lbl">Shared Codebase</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-num">3</span>
                        <span class="stat-lbl">Isolated DBs</span>
                    </div>
                </div>
            </div>
        `;
    }

    // Apply specific highlight path for tenant pipelines
    function highlightTenantPipeline(tenantId) {
        clearHighlights();
        
        canvas.classList.add('focus-active');
        activeHighlight = tenantId;

        // Focus HTML nodes
        const containerNode = document.getElementById(`tenant-${tenantId}`);
        const dbNode = document.getElementById(`db-${tenantId}`);
        const nginxNode = document.getElementById('nginx-node');
        const biNode = document.getElementById('bi-node');

        containerNode.classList.add('focused');
        dbNode.classList.add('focused');
        nginxNode.classList.add('focused');
        biNode.classList.add('focused');

        // Focus corresponding connector lines (SVG)
        // 1. Nginx downstream splits
        document.querySelector('.wire-main').classList.add('focused');
        document.querySelector('.wire-backbone').classList.add('focused');
        document.querySelector(`.tenant-${tenantId}-wire`).classList.add('focused');

        // 2. App-to-database connections
        document.querySelectorAll(`.wire-db.tenant-${tenantId}-wire`).forEach(wire => {
            wire.classList.add('focused');
        });

        // 3. Database-to-BI connections
        document.querySelector(`.wire-bi-dash.curve-${tenantId}`).classList.add('focused');

        // Show details in sidebar
        showDetails(tenantId);
    }

    // Click handler for Tenant Container 1 (Wholesale)
    document.getElementById('tenant-wholesale').addEventListener('click', (e) => {
        // Prevent click bubbling to canvas background
        e.stopPropagation();
        
        // If clicked directly on the shared core sub-box, handle differently
        if (e.target.closest('.shared-core-box')) {
            highlightSharedCore();
        } else {
            highlightTenantPipeline('wholesale');
        }
    });

    // Click handler for Tenant Container 2 (Construction)
    document.getElementById('tenant-construction').addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target.closest('.shared-core-box')) {
            highlightSharedCore();
        } else {
            highlightTenantPipeline('construction');
        }
    });

    // Click handler for Tenant Container 3 (Tours)
    document.getElementById('tenant-tours').addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target.closest('.shared-core-box')) {
            highlightSharedCore();
        } else {
            highlightTenantPipeline('tours');
        }
    });

    // Click handlers for PostgreSQL DBs
    document.getElementById('db-wholesale').addEventListener('click', (e) => {
        e.stopPropagation();
        highlightDatabase('wholesale');
    });

    document.getElementById('db-construction').addEventListener('click', (e) => {
        e.stopPropagation();
        highlightDatabase('construction');
    });

    document.getElementById('db-tours').addEventListener('click', (e) => {
        e.stopPropagation();
        highlightDatabase('tours');
    });

    function highlightDatabase(tenantId) {
        clearHighlights();
        canvas.classList.add('focus-active');
        activeHighlight = `db-${tenantId}`;

        const dbNode = document.getElementById(`db-${tenantId}`);
        const containerNode = document.getElementById(`tenant-${tenantId}`);
        const biNode = document.getElementById('bi-node');

        dbNode.classList.add('focused');
        containerNode.classList.add('focused');
        biNode.classList.add('focused');

        // Highlight App to DB and DB to BI lines
        document.querySelectorAll(`.wire-db.tenant-${tenantId}-wire`).forEach(wire => {
            wire.classList.add('focused');
        });
        document.querySelector(`.wire-bi-dash.curve-${tenantId}`).classList.add('focused');

        showDetails(`db-${tenantId}`);
    }

    // Click handler for Shared Core boxes (All three trigger together)
    function highlightSharedCore() {
        clearHighlights();
        canvas.classList.add('focus-active');
        canvas.classList.add('shared-highlight-active');
        activeHighlight = 'shared-core';

        // Focus Nginx, all 3 tenant containers (to reveal shared cores inside), and Power BI
        document.getElementById('nginx-node').classList.add('focused');
        document.getElementById('tenant-wholesale').classList.add('focused');
        document.getElementById('tenant-construction').classList.add('focused');
        document.getElementById('tenant-tours').classList.add('focused');
        document.getElementById('bi-node').classList.add('focused');

        // Highlight Nginx split lines
        document.querySelector('.wire-main').classList.add('focused');
        document.querySelector('.wire-backbone').classList.add('focused');
        document.querySelector('.tenant-wholesale-wire').classList.add('focused');
        document.querySelector('.tenant-construction-wire').classList.add('focused');
        document.querySelector('.tenant-green-wire').classList.add('focused');

        showDetails('shared-core');
    }

    // Bind sub-box click events directly to catch bubble failures
    document.querySelectorAll('.shared-core-box').forEach(box => {
        box.addEventListener('click', (e) => {
            e.stopPropagation();
            highlightSharedCore();
        });
    });

    // Click handler for NGINX node
    document.getElementById('nginx-node').addEventListener('click', (e) => {
        e.stopPropagation();
        clearHighlights();
        canvas.classList.add('focus-active');
        activeHighlight = 'nginx';

        document.getElementById('nginx-node').classList.add('focused');
        document.getElementById('tenant-wholesale').classList.add('focused');
        document.getElementById('tenant-construction').classList.add('focused');
        document.getElementById('tenant-tours').classList.add('focused');

        // Focus traffic routes
        document.querySelector('.wire-main').classList.add('focused');
        document.querySelector('.wire-backbone').classList.add('focused');
        document.querySelector('.tenant-wholesale-wire').classList.add('focused');
        document.querySelector('.tenant-construction-wire').classList.add('focused');
        document.querySelector('.tenant-green-wire').classList.add('focused');

        showDetails('nginx');
    });

    // Click handler for Power BI Node
    document.getElementById('bi-node').addEventListener('click', (e) => {
        e.stopPropagation();
        clearHighlights();
        canvas.classList.add('focus-active');
        activeHighlight = 'powerbi';

        document.getElementById('bi-node').classList.add('focused');
        document.getElementById('db-wholesale').classList.add('focused');
        document.getElementById('db-construction').classList.add('focused');
        document.getElementById('db-tours').classList.add('focused');

        // Highlight all converged database lines converging down
        document.querySelector('.curve-teal').classList.add('focused');
        document.querySelector('.curve-orange').classList.add('focused');
        document.querySelector('.curve-green').classList.add('focused');

        showDetails('powerbi');
    });

    // Click on canvas background resets everything
    canvas.addEventListener('click', () => {
        clearHighlights();
        resetSidebar();
    });

    // Sidebar Close handler
    closePanelBtn.addEventListener('click', () => {
        detailsPanel.classList.add('collapsed');
        setTimeout(resizeCanvas, 300); // trigger canvas resizing as viewport size increases
    });

    /* ==========================================================================
       4. Control Bar Actions
       ========================================================================== */
    
    // Toggle Themes (Light vs Dark)
    btnTheme.addEventListener('click', () => {
        isDarkTheme = !isDarkTheme;
        
        if (isDarkTheme) {
            document.documentElement.setAttribute('data-theme', 'dark');
            btnTheme.innerHTML = '<i class="fa-solid fa-sun"></i> <span>Light Blueprint</span>';
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            btnTheme.innerHTML = '<i class="fa-solid fa-moon"></i> <span>Dark Theme</span>';
        }
    });

    // Toggle Interactive Dash Flow
    btnInteractive.addEventListener('click', () => {
        isLiveFlowActive = !isLiveFlowActive;
        
        if (isLiveFlowActive) {
            canvas.classList.add('active-flow');
            btnInteractive.classList.add('active');
        } else {
            canvas.classList.remove('active-flow');
            btnInteractive.classList.remove('active');
        }
    });

    // Toggle between Zoom-to-Fit and 1:1 view scrollable
    btnZoomFit.addEventListener('click', () => {
        isFitToScreen = !isFitToScreen;
        
        if (isFitToScreen) {
            btnZoomFit.innerHTML = '<i class="fa-solid fa-expand"></i> <span>Fit Screen</span>';
            btnZoomFit.classList.remove('active');
            resizeCanvas();
        } else {
            btnZoomFit.innerHTML = '<i class="fa-solid fa-compress"></i> <span>1:1 Scroll</span>';
            btnZoomFit.classList.add('active');
            canvas.style.transform = 'scale(1)';
        }
    });

    // A4 Widescreen Print trigger
    btnPrint.addEventListener('click', () => {
        // Collapse details panel so drawing area is clean
        detailsPanel.classList.add('collapsed');
        
        // Let workspace clear up
        setTimeout(() => {
            // Apply standard system print
            window.print();
        }, 300);
    });
});
