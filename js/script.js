
        const db = {
            orders: Array.from({length: 15}, (_, i) => ({
                id: `ORD-99${10 + i}`,
                customer: ["Nguyễn Văn An", "Trần Thị Bình", "Lê Công Vinh", "Phạm Minh Chính", "Hoàng Thu Thủy", "Đặng Văn Lâm"][i % 6],
                product: ["iPhone 15 Pro", "MacBook M3", "AirPods Pro", "Samsung S24", "Sony XM5"][i % 5],
                qty: Math.floor(Math.random() * 3) + 1,
                total: (Math.floor(Math.random() * 20) + 5) * 100000,
                status: ["Pending", "Processing", "Shipped", "Cancelled"][i % 4],
                date: `2024-03-${10 - Math.floor(i/2)}`
            })),
            inventory: Array.from({length: 20}, (_, i) => ({
                sku: `SKU-PRO-${100 + i}`,
                name: ["Laptop Dell XPS", "Bàn phím cơ", "Chuột Logitech", "Màn hình LG", "Tai nghe Bose", "Ổ cứng SSD"][i % 6],
                warehouse: ["Kho HN-01", "Kho HCM-02", "Kho ĐN-01"][i % 3],
                stock: Math.floor(Math.random() * 200),
                reserved: Math.floor(Math.random() * 50),
                price: (Math.floor(Math.random() * 10) + 1) * 500000,
                status: Math.random() > 0.8 ? "Low Stock" : "In Stock"
            })),
            shipments: Array.from({length: 15}, (_, i) => ({
                id: `SHP-${2000 + i}`,
                tracking: `VN${Math.floor(Math.random() * 900000 + 100000)}LGS`,
                carrier: ["GHTK", "GHN", "NinjaVan", "Shopee Express", "J&T Express", "Best Express"][i % 6],
                route: ["Hà Nội ➔ HCM", "HCM ➔ Cần Thơ", "Hà Nội ➔ Hải Phòng", "Đà Nẵng ➔ Huế", "HCM ➔ Đà Lạt", "Bình Dương ➔ HCM"][i % 6],
                weight: (Math.random() * 10 + 0.5).toFixed(1) + "kg",
                status: ["In-Transit", "Shipped", "Delivering", "Returned", "Lost"][i % 5]
            })),
            fulfillment: Array.from({length: 15}, (_, i) => ({
                id: `FF-${500 + i}`,
                orderId: `ORD-99${10 + i}`,
                step: ["Picking", "Packing", "Labeling", "Ready to Ship", "QC Checking", "Handover"][i % 6],
                staff: ["Nguyễn Văn A", "Trần Minh B", "Lê Thị C", "Phạm Văn D", "Hoàng An"][i % 5],
                priority: ["High", "Normal", "Urgent", "Low"][i % 4]
            })),
            inbound: Array.from({length: 12}, (_, i) => ({
                id: `INB-${300 + i}`,
                supplier: ["Apple Inc", "Samsung Mobile", "Logitech Global", "Dell VN", "Sony VN", "Anker Store"][i % 6],
                items: Math.floor(Math.random() * 1000) + 100,
                warehouse: ["Kho HN-01", "Kho HCM-02", "Kho ĐN-01"][i % 3],
                status: ["Arrived", "Inspecting", "Stocked", "Pending", "Cancelled"][i % 5]
            }))
        };

        let currentView = 'inventory';

        function init() {
            renderView();
            lucide.createIcons();
        }

        function switchView(view, el) {
            currentView = view;
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
            el.classList.add('active');
            document.getElementById('mainSearch').value = '';
            renderView();
        }

        function renderView() {
            const head = document.getElementById('tableHead');
            const body = document.getElementById('tableBody');
            const title = document.getElementById('view-title');
            const sub = document.getElementById('view-subtitle');
            const filterMenu = document.getElementById('filterOptions');
            
            body.innerHTML = '';
            filterMenu.innerHTML = `<a onclick="filterByStatus('all')">Tất cả</a>`;

            if (currentView === 'inventory') {
                title.innerText = "Quản lý Tồn kho";
                sub.innerText = "Dữ liệu tồn kho thực tế tại các điểm lưu kho.";
                head.innerHTML = `<th>Mã SKU</th><th>Tên sản phẩm</th><th>Kho bãi</th><th>Tồn thực</th><th>Đang giữ</th><th>Giá vốn</th><th>Trạng thái</th>`;
                db.inventory.forEach(p => {
                    body.innerHTML += `<tr data-status="${p.status}">
                        <td><code style="white-space:nowrap">${p.sku}</code></td>
                        <td><strong style="white-space:nowrap">${p.name}</strong></td>
                        <td><span class="status-badge status-info" style="white-space:nowrap">${p.warehouse}</span></td>
                        <td style="font-weight:700" style="white-space:nowrap">${p.stock}</td>
                        <td ><span style="white-space:nowrap">${p.reserved}</span></td>
                        <td><span style="white-space:nowrap">${p.price.toLocaleString()}đ</span></td>
                        <td><span style="white-space:nowrap" class="status-badge ${p.status === 'Low Stock' ? 'status-danger' : 'status-success'}">${p.status}</span></td>
                    </tr>`;
                });
                ["In Stock", "Low Stock"].forEach(s => filterMenu.innerHTML += `<a onclick="filterByStatus('${s}')">${s}</a>`);
            } 
            else if (currentView === 'orders') {
                title.innerText = "Quản lý Đơn hàng";
                sub.innerText = "Theo dõi các đơn hàng đang được xử lý trên hệ thống.";
                head.innerHTML = `<th>Mã Đơn</th><th>Khách hàng</th><th>Sản phẩm</th><th>Tổng</th><th>Trạng thái</th>`;
                db.orders.forEach(o => {
                    body.innerHTML += `<tr data-status="${o.status}">
                        <td><strong>${o.id}</strong></td>
                        <td>${o.customer}</td>
                        <td>${o.product}</td>
                        <td>${o.total.toLocaleString()}đ</td>
                        <td><span class="status-badge status-${o.status.toLowerCase()}">${o.status}</span></td>
                    </tr>`;
                });
                ["Pending", "Processing", "Shipped", "Cancelled"].forEach(s => filterMenu.innerHTML += `<a onclick="filterByStatus('${s}')">${s}</a>`);
            }
            else if (currentView === 'fulfillment') {
                title.innerText = "Fulfillment Center";
                sub.innerText = "Quy trình vận hành kho: Lấy hàng, Đóng gói và Giao vận.";
                head.innerHTML = `<th>Mã Task</th><th>Mã Đơn</th><th>Giai đoạn</th><th>Nhân viên</th><th>Độ ưu tiên</th>`;
                db.fulfillment.forEach(f => {
                    body.innerHTML += `<tr data-status="${f.priority}">
                        <td><strong>${f.id}</strong></td>
                        <td>${f.orderId}</td>
                        <td><div style="display:flex;align-items:center;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--primary)"></div>${f.step}</div></td>
                        <td>${f.staff}</td>
                        <td><span class="status-badge ${f.priority === 'Urgent' ? 'status-danger' : f.priority === 'High' ? 'status-warning' : 'status-processing'}">${f.priority}</span></td>
                    </tr>`;
                });
                ["High", "Normal", "Urgent", "Low"].forEach(s => filterMenu.innerHTML += `<a onclick="filterByStatus('${s}')">${s}</a>`);
            }
            else if (currentView === 'shipments') {
                title.innerText = "Vận chuyển (LGS)";
                sub.innerText = "Theo dõi hành trình và trạng thái giao hàng từ đối tác 3PL.";
                head.innerHTML = `<th>Mã Vận Đơn</th><th>Đơn vị</th><th>Tuyến đường</th><th>Cân nặng</th><th>Trạng thái</th>`;
                db.shipments.forEach(s => {
                    body.innerHTML += `<tr data-status="${s.status}">
                        <td><span style="font-weight:700; color:var(--primary)">${s.tracking}</span><div style="font-size:0.7rem">${s.id}</div></td>
                        <td><strong>${s.carrier}</strong></td>
                        <td>${s.route}</td>
                        <td>${s.weight}</td>
                        <td><span class="status-badge status-${s.status.toLowerCase().replace(' ', '-')}">${s.status}</span></td>
                    </tr>`;
                });
                ["In-Transit", "Shipped", "Delivering", "Returned", "Lost"].forEach(s => filterMenu.innerHTML += `<a onclick="filterByStatus('${s}')">${s}</a>`);
            }
            else if (currentView === 'inbound') {
                title.innerText = "Nhập hàng Inbound";
                sub.innerText = "Danh sách các lô hàng đang nhập kho từ các nhà cung cấp.";
                head.innerHTML = `<th>Mã Nhập</th><th>Nhà cung cấp</th><th>Số lượng</th><th>Kho nhận</th><th>Trạng thái</th>`;
                db.inbound.forEach(i => {
                    body.innerHTML += `<tr data-status="${i.status}">
                        <td><strong>${i.id}</strong></td>
                        <td>${i.supplier}</td>
                        <td>${i.items} items</td>
                        <td>${i.warehouse}</td>
                        <td><span class="status-badge status-${i.status.toLowerCase()}">${i.status}</span></td>
                    </tr>`;
                });
                ["Arrived", "Inspecting", "Stocked", "Pending", "Cancelled"].forEach(s => filterMenu.innerHTML += `<a onclick="filterByStatus('${s}')">${s}</a>`);
            }
            
            updateStats();
            lucide.createIcons();
        }

        function updateStats() {
            const rows = document.querySelectorAll('#tableBody tr');
            const visible = Array.from(rows).filter(r => r.style.display !== 'none').length;
            document.getElementById('stats-section').innerHTML = `
                <div class="stat-card">
                    <p style="font-size:0.75rem;color:var(--text-muted)">Tổng mục hiển thị</p>
                    <div class="stat-value">${visible}</div>
                </div>
                <div class="stat-card">
                    <p style="font-size:0.75rem;color:var(--text-muted)">Cần xử lý gấp</p>
                    <div class="stat-value" style="color:var(--danger)">${Math.floor(visible * 0.15)}</div>
                </div>
                <div class="stat-card">
                    <p style="font-size:0.75rem;color:var(--text-muted)">Hiệu suất kho</p>
                    <div class="stat-value" style="color:var(--success)">94.8%</div>
                </div>
                <div class="stat-card">
                    <p style="font-size:0.75rem;color:var(--text-muted)">Cập nhật lúc</p>
                    <div class="stat-value" style="font-size:1.1rem; margin-top:12px">${new Date().toLocaleTimeString()}</div>
                </div>
            `;
        }

        function filterByStatus(status) {
            const rows = document.querySelectorAll('#tableBody tr');
            rows.forEach(row => {
                if (status === 'all') row.style.display = '';
                else row.style.display = (row.getAttribute('data-status') === status) ? '' : 'none';
            });
            updateStats();
            toast(`Đã lọc danh sách theo: ${status}`);
        }

        function filterTable(term) {
            const rows = document.querySelectorAll('#tableBody tr');
            rows.forEach(row => {
                const text = row.innerText.toLowerCase();
                row.style.display = text.includes(term.toLowerCase()) ? '' : 'none';
            });
            updateStats();
        }

        function exportToCSV() {
            const rows = Array.from(document.querySelectorAll('#tableBody tr')).filter(r => r.style.display !== 'none');
            if (rows.length === 0) { toast("Không có dữ liệu!"); return; }
            let csvContent = "data:text/csv;charset=utf-8,";
            const headers = Array.from(document.querySelectorAll('#tableHead th')).map(th => th.innerText);
            csvContent += headers.join(",") + "\n";
            rows.forEach(row => {
                const cols = Array.from(row.querySelectorAll('td')).map(td => `"${td.innerText.replace(/"/g, '""')}"`);
                csvContent += cols.join(",") + "\n";
            });
            const link = document.createElement("a");
            link.setAttribute("href", encodeURI(csvContent));
            link.setAttribute("download", `logichain_${currentView}_${Date.now()}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast("Đã xuất file dữ liệu thành công!");
        }

        function toast(msg) {
            const n = document.getElementById('notification');
            n.innerText = msg;
            n.style.display = 'block';
            setTimeout(() => n.style.display = 'none', 3000);
        }

        init();
    