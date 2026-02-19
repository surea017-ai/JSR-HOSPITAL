import { useState } from "react";

// ─── Data ───────────────────────────────────────────────────────────────────

const COLORS = {
  admin: { primary: "#0f4c81", accent: "#e63946", light: "#e8f0fb", badge: "#1d6fa4" },
  staff: { primary: "#1b5e42", accent: "#f4a261", light: "#e8f5ee", badge: "#2d9a67" },
  patient: { primary: "#4a1d96", accent: "#f97316", light: "#f0ebff", badge: "#7c3aed" },
};

const patients = [
  { id: "P001", name: "Arjun Mehta", age: 45, ward: "Cardiology", status: "Admitted", doctor: "Dr. Priya", blood: "O+", date: "Feb 15" },
  { id: "P002", name: "Lakshmi Devi", age: 62, ward: "Neurology", status: "Critical", doctor: "Dr. Rajan", blood: "B+", date: "Feb 17" },
  { id: "P003", name: "Sathish Kumar", age: 33, ward: "Orthopedics", status: "Discharged", doctor: "Dr. Asha", blood: "A+", date: "Feb 10" },
  { id: "P004", name: "Meena Raj", age: 28, ward: "Maternity", status: "Admitted", doctor: "Dr. Kavya", blood: "AB-", date: "Feb 18" },
];

const staff = [
  { id: "S001", name: "Dr. Priya Nair", role: "Cardiologist", shift: "Morning", status: "On Duty", patients: 8 },
  { id: "S002", name: "Dr. Rajan Kumar", role: "Neurologist", shift: "Evening", status: "Off Duty", patients: 5 },
  { id: "S003", name: "Nurse Kavitha", role: "Head Nurse", shift: "Night", status: "On Duty", patients: 12 },
  { id: "S004", name: "Dr. Asha Reddy", role: "Orthopedist", shift: "Morning", status: "On Duty", patients: 6 },
];

const appointments = [
  { id: "A001", patient: "Arjun Mehta", doctor: "Dr. Priya", time: "9:00 AM", date: "Feb 20", type: "Follow-up", status: "Confirmed" },
  { id: "A002", patient: "Renu Singh", doctor: "Dr. Rajan", time: "10:30 AM", date: "Feb 20", type: "Consultation", status: "Pending" },
  { id: "A003", patient: "Suresh P.", doctor: "Dr. Asha", time: "2:00 PM", date: "Feb 21", type: "Check-up", status: "Confirmed" },
];

const myAppointments = [
  { doctor: "Dr. Priya Nair", dept: "Cardiology", date: "Feb 20, 2026", time: "9:00 AM", status: "Confirmed", type: "Follow-up" },
  { doctor: "Dr. Asha Reddy", dept: "Orthopedics", date: "Mar 5, 2026", time: "11:00 AM", status: "Pending", type: "Check-up" },
];

const myReports = [
  { name: "ECG Report", date: "Feb 15, 2026", doctor: "Dr. Priya", category: "Cardiology", result: "Normal" },
  { name: "Blood Test", date: "Feb 10, 2026", doctor: "Dr. Asha", category: "Lab", result: "Reviewed" },
  { name: "X-Ray (Chest)", date: "Jan 28, 2026", doctor: "Dr. Rajan", category: "Radiology", result: "Reviewed" },
];

const myMeds = [
  { name: "Atorvastatin 10mg", frequency: "Once daily", time: "Night", refill: "Feb 28" },
  { name: "Metformin 500mg", frequency: "Twice daily", time: "Morning & Night", refill: "Mar 10" },
  { name: "Amlodipine 5mg", frequency: "Once daily", time: "Morning", refill: "Mar 5" },
];

// ─── Shared Components ───────────────────────────────────────────────────────

const Badge = ({ label, color, bg }) => (
  <span style={{ background: bg || "#f1f5f9", color: color || "#475569", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, letterSpacing: "0.5px", textTransform: "uppercase" }}>
    {label}
  </span>
);

const StatusDot = ({ status }) => {
  const map = { Admitted: "#2563eb", Critical: "#dc2626", Discharged: "#16a34a", "On Duty": "#16a34a", "Off Duty": "#9ca3af", Confirmed: "#2563eb", Pending: "#f59e0b" };
  return <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: map[status] || "#ccc", marginRight: 6 }} />;
};

const Card = ({ children, style = {} }) => (
  <div style={{ background: "#fff", borderRadius: 16, padding: "20px 22px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #f0f0f0", ...style }}>
    {children}
  </div>
);

const StatCard = ({ label, value, icon, color, sub }) => (
  <div style={{ background: "#fff", borderRadius: 16, padding: "18px 20px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0f0f0", display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 50, height: 50, borderRadius: 14, background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{icon}</div>
    <div>
      <div style={{ fontSize: 26, fontWeight: 800, color: "#1a1a2e", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12, color: "#6b7280", marginTop: 3, fontWeight: 500 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: color, marginTop: 2, fontWeight: 600 }}>{sub}</div>}
    </div>
  </div>
);

const SectionTitle = ({ children, color }) => (
  <div style={{ fontSize: 15, fontWeight: 700, color: color || "#1a1a2e", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
    <span style={{ width: 4, height: 18, background: color, borderRadius: 2, display: "inline-block" }} />
    {children}
  </div>
);

// ─── Sidebar ─────────────────────────────────────────────────────────────────

const navItems = {
  admin: [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "patients", icon: "🛏️", label: "Patients" },
    { id: "staff", icon: "👨‍⚕️", label: "Staff" },
    { id: "appointments", icon: "📅", label: "Appointments" },
    { id: "inventory", icon: "💊", label: "Inventory" },
    { id: "billing", icon: "💳", label: "Billing" },
    { id: "reports", icon: "📊", label: "Reports" },
  ],
  staff: [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "mypatients", icon: "🛏️", label: "My Patients" },
    { id: "schedule", icon: "📅", label: "Schedule" },
    { id: "prescriptions", icon: "💊", label: "Prescriptions" },
    { id: "labreports", icon: "🧪", label: "Lab Reports" },
    { id: "messages", icon: "💬", label: "Messages" },
  ],
  patient: [
    { id: "dashboard", icon: "🏠", label: "My Health" },
    { id: "appointments", icon: "📅", label: "Appointments" },
    { id: "reports", icon: "📋", label: "My Reports" },
    { id: "medications", icon: "💊", label: "Medications" },
    { id: "billing", icon: "💳", label: "Billing" },
    { id: "messages", icon: "💬", label: "Messages" },
  ],
};

const roleLabels = { admin: "Admin Portal", staff: "Staff Portal", patient: "Patient Portal" };
const roleAvatars = { admin: "👩‍💼", staff: "👨‍⚕️", patient: "👤" };
const roleNames = { admin: "Admin User", staff: "Dr. Priya Nair", patient: "Arjun Mehta" };

function Sidebar({ role, active, setActive, collapsed, setCollapsed }) {
  const c = COLORS[role];
  return (
    <div style={{ width: collapsed ? 64 : 220, background: c.primary, minHeight: "100vh", display: "flex", flexDirection: "column", transition: "width 0.25s", flexShrink: 0, position: "relative" }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? "20px 0" : "22px 20px", borderBottom: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", gap: 10, justifyContent: collapsed ? "center" : "flex-start" }}>
        <span style={{ fontSize: 26 }}>🏥</span>
        {!collapsed && <div>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 15, letterSpacing: "-0.3px" }}>MedCare</div>
          <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10, fontWeight: 600 }}>{roleLabels[role]}</div>
        </div>}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px" }}>
        {navItems[role].map(item => (
          <div key={item.id} onClick={() => setActive(item.id)}
            style={{ display: "flex", alignItems: "center", gap: 12, padding: collapsed ? "12px 0" : "11px 14px", borderRadius: 12, cursor: "pointer", marginBottom: 2, justifyContent: collapsed ? "center" : "flex-start",
              background: active === item.id ? "rgba(255,255,255,0.18)" : "transparent",
              transition: "background 0.15s" }}>
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            {!collapsed && <span style={{ color: active === item.id ? "#fff" : "rgba(255,255,255,0.65)", fontSize: 13, fontWeight: active === item.id ? 700 : 500 }}>{item.label}</span>}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: collapsed ? "16px 0" : "16px 16px", borderTop: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", gap: 10, justifyContent: collapsed ? "center" : "flex-start" }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{roleAvatars[role]}</div>
        {!collapsed && <div>
          <div style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{roleNames[role]}</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>{roleLabels[role]}</div>
        </div>}
      </div>

      {/* Collapse toggle */}
      <div onClick={() => setCollapsed(!collapsed)}
        style={{ position: "absolute", top: 22, right: -12, width: 24, height: 24, background: "#fff", border: `2px solid ${c.primary}`, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, zIndex: 10 }}>
        {collapsed ? "›" : "‹"}
      </div>
    </div>
  );
}

// ─── Topbar ──────────────────────────────────────────────────────────────────

function Topbar({ role, active }) {
  const c = COLORS[role];
  const label = navItems[role].find(n => n.id === active)?.label || "Dashboard";
  return (
    <div style={{ height: 60, background: "#fff", borderBottom: "1px solid #f0f0f0", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", flexShrink: 0 }}>
      <div style={{ fontWeight: 700, fontSize: 17, color: "#1a1a2e" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ fontSize: 12, color: "#9ca3af" }}>Thu, Feb 19, 2026</div>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <span style={{ fontSize: 20 }}>🔔</span>
          <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, background: c.accent, borderRadius: "50%" }} />
        </div>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, cursor: "pointer" }}>{roleAvatars[role]}</div>
      </div>
    </div>
  );
}

// ─── ADMIN SCREENS ───────────────────────────────────────────────────────────

function AdminDashboard() {
  const c = COLORS.admin;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="Total Patients" value="1,284" icon="🛏️" color={c.primary} sub="+12 today" />
        <StatCard label="Staff On Duty" value="48" icon="👨‍⚕️" color={c.badge} sub="6 departments" />
        <StatCard label="Today's Appointments" value="93" icon="📅" color="#7c3aed" sub="18 pending" />
        <StatCard label="Bed Occupancy" value="78%" icon="🏥" color={c.accent} sub="312 / 400 beds" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card>
          <SectionTitle color={c.primary}>Recent Patients</SectionTitle>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                {["ID", "Name", "Ward", "Doctor", "Status"].map(h => (
                  <th key={h} style={{ textAlign: "left", fontSize: 11, color: "#9ca3af", fontWeight: 600, padding: "6px 8px", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {patients.map(p => (
                <tr key={p.id} style={{ borderBottom: "1px solid #fafafa" }}>
                  <td style={{ padding: "10px 8px", fontSize: 12, color: "#6b7280", fontFamily: "monospace" }}>{p.id}</td>
                  <td style={{ padding: "10px 8px", fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{p.name}</td>
                  <td style={{ padding: "10px 8px" }}><Badge label={p.ward} color={c.primary} bg={c.light} /></td>
                  <td style={{ padding: "10px 8px", fontSize: 12, color: "#6b7280" }}>{p.doctor}</td>
                  <td style={{ padding: "10px 8px" }}><StatusDot status={p.status} /><span style={{ fontSize: 12 }}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <SectionTitle color={c.primary}>Department Load</SectionTitle>
          {[
            { dept: "Cardiology", used: 85, total: 40 },
            { dept: "Neurology", used: 60, total: 30 },
            { dept: "Orthopedics", used: 45, total: 25 },
            { dept: "Maternity", used: 92, total: 20 },
            { dept: "ICU", used: 78, total: 15 },
          ].map(d => (
            <div key={d.dept} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{d.dept}</span>
                <span style={{ fontSize: 12, color: d.used > 80 ? c.accent : "#6b7280", fontWeight: 600 }}>{d.used}%</span>
              </div>
              <div style={{ height: 8, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${d.used}%`, background: d.used > 80 ? c.accent : c.primary, borderRadius: 4, transition: "width 0.5s" }} />
              </div>
            </div>
          ))}
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <SectionTitle color={c.primary}>Today's Appointments</SectionTitle>
          {appointments.map(a => (
            <div key={a.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f9fafb" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{a.patient}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{a.doctor} · {a.type}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: c.primary }}>{a.time}</div>
                <StatusDot status={a.status} /><span style={{ fontSize: 11 }}>{a.status}</span>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <SectionTitle color={c.primary}>Staff On Duty</SectionTitle>
          {staff.filter(s => s.status === "On Duty").map(s => (
            <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #f9fafb" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👨‍⚕️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{s.name}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{s.role}</div>
              </div>
              <Badge label={`${s.patients} pts`} color={c.badge} bg={c.light} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function AdminPatients() {
  const c = COLORS.admin;
  const [search, setSearch] = useState("");
  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, alignItems: "center" }}>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Search patients..."
          style={{ padding: "10px 16px", borderRadius: 12, border: "1.5px solid #e5e7eb", fontSize: 13, width: 280, outline: "none" }} />
        <button style={{ background: c.primary, color: "#fff", border: "none", borderRadius: 12, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>+ Admit Patient</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {filtered.map(p => (
          <Card key={p.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🛏️</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e" }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>ID: {p.id} · Age: {p.age} · {p.blood}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center" }}><StatusDot status={p.status} /><span style={{ fontSize: 12 }}>{p.status}</span></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[["Ward", p.ward], ["Doctor", p.doctor], ["Admitted", p.date]].map(([k, v]) => (
                <div key={k} style={{ background: "#f9fafb", borderRadius: 10, padding: "8px 12px" }}>
                  <div style={{ fontSize: 10, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AdminStaff() {
  const c = COLORS.admin;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ fontSize: 13, color: "#6b7280" }}>{staff.length} staff members registered</div>
        <button style={{ background: c.primary, color: "#fff", border: "none", borderRadius: 12, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>+ Add Staff</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {staff.map(s => (
          <Card key={s.id}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 14 }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>👨‍⚕️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e" }}>{s.name}</div>
                <div style={{ fontSize: 12, color: "#9ca3af" }}>{s.role} · {s.id}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <StatusDot status={s.status} />
                <span style={{ fontSize: 12 }}>{s.status}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 1, background: "#f9fafb", borderRadius: 10, padding: "8px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: "#9ca3af", fontWeight: 600 }}>SHIFT</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#374151" }}>{s.shift}</div>
              </div>
              <div style={{ flex: 1, background: "#f9fafb", borderRadius: 10, padding: "8px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: "#9ca3af", fontWeight: 600 }}>PATIENTS</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: c.primary }}>{s.patients}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AdminAppointments() {
  const c = COLORS.admin;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="Today" value="93" icon="📅" color={c.primary} />
        <StatCard label="Confirmed" value="75" icon="✅" color="#16a34a" />
        <StatCard label="Pending" value="18" icon="⏳" color={c.accent} />
      </div>
      <Card>
        <SectionTitle color={c.primary}>All Appointments</SectionTitle>
        {appointments.map(a => (
          <div key={a.id} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #f0f0f0", gap: 16 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>📅</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e" }}>{a.patient}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>{a.doctor} · {a.type}</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: c.primary }}>{a.time}</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>{a.date}</div>
            </div>
            <Badge label={a.status} color={a.status === "Confirmed" ? "#16a34a" : "#f59e0b"} bg={a.status === "Confirmed" ? "#dcfce7" : "#fef3c7"} />
          </div>
        ))}
      </Card>
    </div>
  );
}

function AdminBilling() {
  const c = COLORS.admin;
  const bills = [
    { patient: "Arjun Mehta", id: "B0041", amount: "₹18,500", status: "Paid", date: "Feb 17" },
    { patient: "Lakshmi Devi", id: "B0042", amount: "₹42,200", status: "Pending", date: "Feb 18" },
    { patient: "Meena Raj", id: "B0043", amount: "₹9,800", status: "Pending", date: "Feb 19" },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="Revenue Today" value="₹2.4L" icon="💰" color={c.primary} sub="+8% vs yesterday" />
        <StatCard label="Pending Bills" value="28" icon="⏳" color={c.accent} />
        <StatCard label="Monthly Revenue" value="₹48L" icon="📈" color="#16a34a" />
      </div>
      <Card>
        <SectionTitle color={c.primary}>Billing Records</SectionTitle>
        {bills.map(b => (
          <div key={b.id} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #f0f0f0", gap: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{b.patient}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>{b.id} · {b.date}</div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: c.primary }}>{b.amount}</div>
            <Badge label={b.status} color={b.status === "Paid" ? "#16a34a" : "#f59e0b"} bg={b.status === "Paid" ? "#dcfce7" : "#fef3c7"} />
          </div>
        ))}
      </Card>
    </div>
  );
}

function AdminInventory() {
  const c = COLORS.admin;
  const items = [
    { name: "Paracetamol 500mg", stock: 1240, unit: "tablets", status: "Good" },
    { name: "Surgical Gloves (L)", stock: 48, unit: "boxes", status: "Low" },
    { name: "IV Saline 500ml", stock: 320, unit: "bags", status: "Good" },
    { name: "Syringes 5ml", stock: 12, unit: "boxes", status: "Critical" },
    { name: "Bandages", stock: 200, unit: "rolls", status: "Good" },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="Total Items" value="284" icon="💊" color={c.primary} />
        <StatCard label="Low Stock" value="12" icon="⚠️" color={c.accent} sub="Reorder needed" />
        <StatCard label="Critical" value="3" icon="🚨" color="#dc2626" />
      </div>
      <Card>
        <SectionTitle color={c.primary}>Inventory List</SectionTitle>
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f0f0f0", gap: 12 }}>
            <span style={{ fontSize: 20 }}>💊</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>{item.stock} {item.unit}</div>
            </div>
            <Badge label={item.status}
              color={item.status === "Good" ? "#16a34a" : item.status === "Low" ? "#f59e0b" : "#dc2626"}
              bg={item.status === "Good" ? "#dcfce7" : item.status === "Low" ? "#fef3c7" : "#fee2e2"} />
          </div>
        ))}
      </Card>
    </div>
  );
}

function AdminReports() {
  const c = COLORS.admin;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
        {[
          { title: "Patient Admissions", value: "+12%", sub: "vs last month", icon: "📈", color: "#16a34a" },
          { title: "Revenue Growth", value: "+8%", sub: "vs last month", icon: "💰", color: c.primary },
          { title: "Staff Utilization", value: "84%", sub: "average this week", icon: "👨‍⚕️", color: "#7c3aed" },
          { title: "Avg. Patient Stay", value: "4.2 days", sub: "across all wards", icon: "🛏️", color: c.accent },
        ].map((r, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: r.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{r.icon}</div>
              <div>
                <div style={{ fontSize: 13, color: "#9ca3af", fontWeight: 500 }}>{r.title}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: r.color, lineHeight: 1.2 }}>{r.value}</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>{r.sub}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── STAFF SCREENS ───────────────────────────────────────────────────────────

function StaffDashboard() {
  const c = COLORS.staff;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <StatCard label="My Patients" value="8" icon="🛏️" color={c.primary} />
        <StatCard label="Today's Rounds" value="3" icon="🔄" color={c.badge} sub="Next: 2:00 PM" />
        <StatCard label="Pending Lab" value="5" icon="🧪" color="#7c3aed" />
        <StatCard label="New Messages" value="2" icon="💬" color={c.accent} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20, marginBottom: 20 }}>
        <Card>
          <SectionTitle color={c.primary}>My Patients Today</SectionTitle>
          {patients.map(p => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #f9fafb" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🛏️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a2e" }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>Age {p.age} · {p.ward} · {p.blood}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <StatusDot status={p.status} /><span style={{ fontSize: 11 }}>{p.status}</span>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <SectionTitle color={c.primary}>Today's Schedule</SectionTitle>
          {[
            { time: "8:00 AM", task: "Morning Ward Rounds", type: "Round" },
            { time: "9:30 AM", task: "Arjun Mehta - ECG Review", type: "Consult" },
            { time: "11:00 AM", task: "Meena Raj - Follow-up", type: "Follow-up" },
            { time: "2:00 PM", task: "Afternoon Rounds", type: "Round" },
            { time: "4:30 PM", task: "Lab Results Review", type: "Admin" },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "9px 0", borderBottom: "1px solid #f9fafb" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: c.primary, width: 60, flexShrink: 0 }}>{t.time}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{t.task}</div>
                <Badge label={t.type} color={c.badge} bg={c.light} />
              </div>
            </div>
          ))}
        </Card>
      </div>

      <Card>
        <SectionTitle color={c.primary}>Recent Prescriptions Issued</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {[
            { patient: "Arjun Mehta", meds: "Atorvastatin, Metformin", date: "Feb 18" },
            { patient: "Lakshmi Devi", meds: "Aspirin, Clopidogrel", date: "Feb 17" },
            { patient: "Meena Raj", meds: "Folic Acid, Iron", date: "Feb 17" },
          ].map((rx, i) => (
            <div key={i} style={{ background: c.light, borderRadius: 12, padding: "12px 14px" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a2e" }}>{rx.patient}</div>
              <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4 }}>{rx.meds}</div>
              <div style={{ fontSize: 11, color: c.badge, marginTop: 6, fontWeight: 600 }}>{rx.date}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function StaffMyPatients() {
  const c = COLORS.staff;
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {patients.map(p => (
          <Card key={p.id} style={{ borderLeft: `4px solid ${p.status === "Critical" ? "#dc2626" : c.primary}` }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🛏️</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e" }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#9ca3af" }}>ID: {p.id} · Age: {p.age} · {p.blood}</div>
                <div style={{ marginTop: 4 }}><StatusDot status={p.status} /><span style={{ fontSize: 12 }}>{p.status}</span></div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
              {[["Ward", p.ward], ["Admitted", p.date]].map(([k, v]) => (
                <div key={k} style={{ background: "#f9fafb", borderRadius: 10, padding: "8px 12px" }}>
                  <div style={{ fontSize: 10, color: "#9ca3af", fontWeight: 600 }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ flex: 1, background: c.primary, color: "#fff", border: "none", borderRadius: 10, padding: "8px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>View Chart</button>
              <button style={{ flex: 1, background: c.light, color: c.primary, border: `1px solid ${c.primary}30`, borderRadius: 10, padding: "8px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Prescribe</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function StaffSchedule() {
  const c = COLORS.staff;
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const slots = ["8:00", "9:00", "10:00", "11:00", "12:00", "2:00", "3:00", "4:00"];
  const events = { "Thu-9:00": "Arjun Mehta", "Thu-11:00": "Meena Raj", "Wed-10:00": "Lakshmi Devi", "Fri-8:00": "Ward Rounds" };
  return (
    <div>
      <Card>
        <SectionTitle color={c.primary}>Weekly Schedule</SectionTitle>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 500 }}>
            <thead>
              <tr>
                <th style={{ width: 60, fontSize: 11, color: "#9ca3af", padding: "6px" }} />
                {days.map(d => (
                  <th key={d} style={{ fontSize: 12, color: d === "Thu" ? c.primary : "#374151", fontWeight: 700, padding: "8px 6px", textAlign: "center", background: d === "Thu" ? c.light : "transparent", borderRadius: 8 }}>{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slots.map(slot => (
                <tr key={slot}>
                  <td style={{ fontSize: 11, color: "#9ca3af", padding: "8px 6px", fontWeight: 600 }}>{slot}</td>
                  {days.map(d => {
                    const key = `${d}-${slot}`;
                    const ev = events[key];
                    return (
                      <td key={d} style={{ padding: "4px 4px" }}>
                        {ev ? (
                          <div style={{ background: c.primary, color: "#fff", borderRadius: 8, padding: "6px 8px", fontSize: 11, fontWeight: 600, textAlign: "center" }}>{ev}</div>
                        ) : (
                          <div style={{ height: 30, background: "#f9fafb", borderRadius: 8 }} />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function StaffLabReports() {
  const c = COLORS.staff;
  const labs = [
    { patient: "Arjun Mehta", test: "Lipid Panel", ordered: "Feb 17", status: "Ready", result: "High LDL" },
    { patient: "Lakshmi Devi", test: "MRI Brain", ordered: "Feb 17", status: "Pending", result: "—" },
    { patient: "Meena Raj", test: "CBC", ordered: "Feb 18", status: "Ready", result: "Normal" },
  ];
  return (
    <div>
      <Card>
        <SectionTitle color={c.primary}>Lab Reports</SectionTitle>
        {labs.map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #f0f0f0", gap: 14 }}>
            <span style={{ fontSize: 24 }}>🧪</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{l.patient}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>{l.test} · Ordered {l.ordered}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: l.result !== "—" ? "#374151" : "#9ca3af" }}>{l.result}</div>
              <Badge label={l.status} color={l.status === "Ready" ? "#16a34a" : "#f59e0b"} bg={l.status === "Ready" ? "#dcfce7" : "#fef3c7"} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function StaffMessages() {
  const c = COLORS.staff;
  const msgs = [
    { from: "Dr. Rajan Kumar", msg: "Please review Lakshmi Devi's MRI results when available.", time: "10:30 AM", unread: true },
    { from: "Admin", msg: "Staff meeting tomorrow at 8 AM in conference room B.", time: "9:00 AM", unread: true },
    { from: "Nurse Kavitha", msg: "Room 204 patient requesting pain medication review.", time: "Yesterday", unread: false },
  ];
  return (
    <Card>
      <SectionTitle color={c.primary}>Messages</SectionTitle>
      {msgs.map((m, i) => (
        <div key={i} style={{ display: "flex", gap: 12, padding: "14px 0", borderBottom: "1px solid #f0f0f0", background: m.unread ? c.light : "transparent", borderRadius: m.unread ? 10 : 0, paddingLeft: m.unread ? 12 : 0 }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>💬</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{m.from}</span>
              <span style={{ fontSize: 11, color: "#9ca3af" }}>{m.time}</span>
            </div>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 3 }}>{m.msg}</div>
          </div>
          {m.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.accent, marginTop: 6, flexShrink: 0 }} />}
        </div>
      ))}
    </Card>
  );
}

function StaffPrescriptions() {
  const c = COLORS.staff;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <button style={{ background: c.primary, color: "#fff", border: "none", borderRadius: 12, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>+ New Prescription</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {[
          { patient: "Arjun Mehta", meds: ["Atorvastatin 10mg", "Metformin 500mg", "Amlodipine 5mg"], date: "Feb 18", status: "Active" },
          { patient: "Lakshmi Devi", meds: ["Aspirin 75mg", "Clopidogrel 75mg"], date: "Feb 17", status: "Active" },
          { patient: "Meena Raj", meds: ["Folic Acid 5mg", "Iron 150mg"], date: "Feb 17", status: "Active" },
        ].map((rx, i) => (
          <Card key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{rx.patient}</div>
              <Badge label={rx.status} color="#16a34a" bg="#dcfce7" />
            </div>
            <div style={{ marginBottom: 10 }}>
              {rx.meds.map((m, j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 14 }}>💊</span>
                  <span style={{ fontSize: 12, color: "#374151" }}>{m}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: "#9ca3af" }}>Issued: {rx.date}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── PATIENT SCREENS ─────────────────────────────────────────────────────────

function PatientDashboard() {
  const c = COLORS.patient;
  return (
    <div>
      <Card style={{ background: `linear-gradient(135deg, ${c.primary}, #6d28d9)`, border: "none", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>👤</div>
          <div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 500 }}>Welcome back,</div>
            <div style={{ color: "#fff", fontSize: 20, fontWeight: 800 }}>Arjun Mehta</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 2 }}>ID: P001 · Blood Group: O+ · Age: 45</div>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <Badge label="Admitted" color="#fff" bg="rgba(255,255,255,0.2)" />
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, marginTop: 6 }}>Ward: Cardiology</div>
          </div>
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 }}>
        <StatCard label="Next Appointment" value="Feb 20" icon="📅" color={c.primary} sub="9:00 AM" />
        <StatCard label="Active Medications" value="3" icon="💊" color="#16a34a" />
        <StatCard label="My Doctor" value="Dr. Priya" icon="👨‍⚕️" color={c.badge} sub="Cardiologist" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <SectionTitle color={c.primary}>Today's Medications</SectionTitle>
          {myMeds.map((m, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #f9fafb" }}>
              <span style={{ fontSize: 20 }}>💊</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{m.frequency} · {m.time}</div>
              </div>
              <div style={{ width: 28, height: 28, borderRadius: "50%", border: `2px solid ${c.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, cursor: "pointer", color: c.primary }}>✓</div>
            </div>
          ))}
        </Card>

        <Card>
          <SectionTitle color={c.primary}>Recent Reports</SectionTitle>
          {myReports.map((r, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #f9fafb" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📋</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{r.date} · {r.doctor}</div>
              </div>
              <Badge label={r.result} color="#16a34a" bg="#dcfce7" />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function PatientAppointments() {
  const c = COLORS.patient;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <button style={{ background: c.primary, color: "#fff", border: "none", borderRadius: 12, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>+ Book Appointment</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {myAppointments.map((a, i) => (
          <Card key={i} style={{ borderLeft: `4px solid ${c.primary}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 46, height: 46, borderRadius: 14, background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👨‍⚕️</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{a.doctor}</div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>{a.dept} · {a.type}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: c.primary }}>{a.date}</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>{a.time}</div>
                <div style={{ marginTop: 4 }}><Badge label={a.status} color={a.status === "Confirmed" ? "#16a34a" : "#f59e0b"} bg={a.status === "Confirmed" ? "#dcfce7" : "#fef3c7"} /></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PatientReports() {
  const c = COLORS.patient;
  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {myReports.map((r, i) => (
          <Card key={i}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>📋</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{r.name}</div>
                <div style={{ fontSize: 12, color: "#9ca3af" }}>{r.doctor} · {r.category} · {r.date}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <Badge label={r.result} color="#16a34a" bg="#dcfce7" />
                <div style={{ marginTop: 8 }}>
                  <button style={{ background: c.light, color: c.primary, border: `1px solid ${c.primary}30`, borderRadius: 8, padding: "5px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Download PDF</button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PatientMedications() {
  const c = COLORS.patient;
  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {myMeds.map((m, i) => (
          <Card key={i} style={{ borderLeft: `4px solid ${c.primary}` }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <span style={{ fontSize: 28 }}>💊</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 3 }}>{m.frequency} · {m.time}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>Refill by</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: c.primary }}>{m.refill}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PatientBilling() {
  const c = COLORS.patient;
  const bills = [
    { desc: "Consultation - Dr. Priya", amount: "₹500", date: "Feb 17", status: "Paid" },
    { desc: "ECG Test", amount: "₹1,200", date: "Feb 15", status: "Paid" },
    { desc: "Ward Charges (3 days)", amount: "₹9,000", date: "Feb 18", status: "Pending" },
    { desc: "Medications", amount: "₹800", date: "Feb 18", status: "Pending" },
  ];
  const total = "₹11,500";
  return (
    <div>
      <Card style={{ background: `linear-gradient(135deg, ${c.primary}, #6d28d9)`, border: "none", marginBottom: 20, textAlign: "center" }}>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 500 }}>Outstanding Balance</div>
        <div style={{ color: "#fff", fontSize: 36, fontWeight: 900, marginTop: 4 }}>{total}</div>
        <button style={{ marginTop: 12, background: "#fff", color: c.primary, border: "none", borderRadius: 10, padding: "10px 28px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Pay Now</button>
      </Card>
      <Card>
        <SectionTitle color={c.primary}>Bill Breakdown</SectionTitle>
        {bills.map((b, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f0f0f0", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{b.desc}</div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>{b.date}</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e" }}>{b.amount}</div>
            <Badge label={b.status} color={b.status === "Paid" ? "#16a34a" : "#f59e0b"} bg={b.status === "Paid" ? "#dcfce7" : "#fef3c7"} />
          </div>
        ))}
      </Card>
    </div>
  );
}

function PatientMessages() {
  const c = COLORS.patient;
  const msgs = [
    { from: "Dr. Priya Nair", msg: "Your ECG results look stable. Keep taking medications as prescribed.", time: "Today 10:00 AM", unread: true },
    { from: "Hospital Admin", msg: "Your appointment for Feb 20 is confirmed at 9:00 AM.", time: "Yesterday", unread: false },
  ];
  return (
    <Card>
      <SectionTitle color={c.primary}>Messages from Your Care Team</SectionTitle>
      {msgs.map((m, i) => (
        <div key={i} style={{ display: "flex", gap: 12, padding: "14px 0", borderBottom: "1px solid #f0f0f0" }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: c.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>👨‍⚕️</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{m.from}</span>
              <span style={{ fontSize: 11, color: "#9ca3af" }}>{m.time}</span>
            </div>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{m.msg}</div>
          </div>
          {m.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.accent, marginTop: 6, flexShrink: 0 }} />}
        </div>
      ))}
    </Card>
  );
}

// ─── Screen Router ───────────────────────────────────────────────────────────

function renderScreen(role, active) {
  if (role === "admin") {
    if (active === "dashboard") return <AdminDashboard />;
    if (active === "patients") return <AdminPatients />;
    if (active === "staff") return <AdminStaff />;
    if (active === "appointments") return <AdminAppointments />;
    if (active === "billing") return <AdminBilling />;
    if (active === "inventory") return <AdminInventory />;
    if (active === "reports") return <AdminReports />;
  }
  if (role === "staff") {
    if (active === "dashboard") return <StaffDashboard />;
    if (active === "mypatients") return <StaffMyPatients />;
    if (active === "schedule") return <StaffSchedule />;
    if (active === "prescriptions") return <StaffPrescriptions />;
    if (active === "labreports") return <StaffLabReports />;
    if (active === "messages") return <StaffMessages />;
  }
  if (role === "patient") {
    if (active === "dashboard") return <PatientDashboard />;
    if (active === "appointments") return <PatientAppointments />;
    if (active === "reports") return <PatientReports />;
    if (active === "medications") return <PatientMedications />;
    if (active === "billing") return <PatientBilling />;
    if (active === "messages") return <PatientMessages />;
  }
  return null;
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [role, setRole] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  if (!role) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f4c81 0%, #4a1d96 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🏥</div>
          <h1 style={{ color: "#fff", fontSize: 32, fontWeight: 900, margin: "0 0 6px" }}>MedCare HMS</h1>
          <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 40, fontSize: 15 }}>Hospital Management System</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            {[
              { role: "admin", label: "Admin Portal", icon: "👩‍💼", color: "#0f4c81" },
              { role: "staff", label: "Staff Portal", icon: "👨‍⚕️", color: "#1b5e42" },
              { role: "patient", label: "Patient Portal", icon: "👤", color: "#4a1d96" },
            ].map(r => (
              <div key={r.role} onClick={() => { setRole(r.role); setActive("dashboard"); }}
                style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", border: "1.5px solid rgba(255,255,255,0.2)", borderRadius: 20, padding: "28px 32px", cursor: "pointer", transition: "transform 0.2s, background 0.2s", minWidth: 140 }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>{r.icon}</div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{r.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", background: "#f8fafc" }}>
      <Sidebar role={role} active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar role={role} active={active} />
        <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
          {renderScreen(role, active)}
        </div>
      </div>
      {/* Role switcher */}
      <div style={{ position: "fixed", bottom: 20, right: 20, display: "flex", gap: 8 }}>
        {["admin", "staff", "patient"].map(r => (
          <button key={r} onClick={() => { setRole(r); setActive("dashboard"); }}
            style={{ background: role === r ? COLORS[r].primary : "#fff", color: role === r ? "#fff" : "#374151", border: `2px solid ${COLORS[r].primary}`, borderRadius: 10, padding: "7px 14px", fontSize: 11, fontWeight: 700, cursor: "pointer", textTransform: "capitalize", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
            {r === "admin" ? "👩‍💼" : r === "staff" ? "👨‍⚕️" : "👤"} {r}
          </button>
        ))}
        <button onClick={() => setRole(null)} style={{ background: "#fff", color: "#374151", border: "2px solid #e5e7eb", borderRadius: 10, padding: "7px 14px", fontSize: 11, fontWeight: 700, cursor: "pointer", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>🏠 Home</button>
      </div>
    </div>
  );
}
