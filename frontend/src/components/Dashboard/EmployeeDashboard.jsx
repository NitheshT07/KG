// import React, { useEffect, useState } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import Header from "../Common/Header";
// import EmployeeProfile from "../Common/EmployeeProfile";
// import EmployeeLeaves from "./EmployeeLeaves";
// import EmployeeLoans from "./EmployeeLoans";
// import Announcements from "../Common/Announcements";
// import EmployeeTimesheet from "./EmployeeTimesheet";
// import EmployeeAttendance from "./EmployeeAttendance";

// import { attendanceService } from "../../services/attendanceService";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
//   CartesianGrid,
// } from "recharts";
// import "../../../src/App.css";

// const DashboardPage = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const [activeTab, setActiveTab] = useState("overview");
//   const [isDark, setIsDark] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const [attendanceSummary, setAttendanceSummary] = useState([]);
//   const [loanSummary, setLoanSummary] = useState({
//     totalLoans: 0,
//     approved: 0,
//     pending: 0,
//     rejected: 0,
//   });
//   const [leaveSummary, setLeaveSummary] = useState([]);

//   const PIE_COLORS = ["#10b981", "#f59e0b", "#ef4444"];

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   // ===== Fetch Loan Summary =====
//   const fetchLoanSummary = async () => {
//     if (!user?.employeeId) return;

//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/loans/my-loans/${user.employeeId}`
//       );
//       if (!res.ok) throw new Error(`Loan fetch failed (${res.status})`);

//       const data = await res.json();
//       console.log("✅ Loan data fetched successfully:", data);

//       const loans = Array.isArray(data) ? data : data.loans || [];

//       // Match lowercase values from DB
//       const approved = loans.filter((l) => l.status === "approved").length;
//       const pending = loans.filter((l) => l.status === "pending").length;
//       const rejected = loans.filter((l) => l.status === "rejected").length;

//       setLoanSummary({
//         totalLoans: loans.length,
//         approved,
//         pending,
//         rejected,
//       });
//     } catch (err) {
//       console.error("❌ Loan fetch error:", err.message);
//     }
//   };

//   // ===== Fetch Dashboard Data =====
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         if (!user?.employeeId) return;

//         console.log("📥 Fetching attendance for employee:", user.employeeId);

//         const attendanceRes =
//           await attendanceService.getAttendanceByEmployeeId(user.employeeId);
//         let attendanceData = Array.isArray(attendanceRes.attendance)
//           ? attendanceRes.attendance
//           : Array.isArray(attendanceRes)
//           ? attendanceRes
//           : [];

//         attendanceData = attendanceData.map((a) => ({
//           ...a,
//           hoursWorked:
//             a.totalWorked && a.totalWorked !== "N/A"
//               ? parseFloat(a.totalWorked.split(" ")[0])
//               : 0,
//         }));

//         setAttendanceSummary(attendanceData);

//         const leaveRes = await fetch(
//           `http://localhost:5000/api/leave/employee/${user.employeeId}`
//         ).then((r) => r.json());
//         setLeaveSummary(leaveRes);

//         await fetchLoanSummary();
//       } catch (err) {
//         console.error("❌ Error fetching dashboard data:", err.message);
//       }
//     };

//     fetchData();
//     const interval = setInterval(fetchData, 60000);
//     return () => clearInterval(interval);
//   }, [user]);

//   // ===== Metrics =====
//   const totalHours = attendanceSummary.reduce(
//     (sum, record) => sum + (record.hoursWorked || 0),
//     0
//   );

//   const daysLogged = attendanceSummary.filter(
//     (a) => a.status === "Present"
//   ).length;

//   const leavesTaken = Array.isArray(leaveSummary)
//   ? leaveSummary.filter(l => l.approved === "approved").length
//   : 0;


//   const toggleTheme = () => setIsDark((prev) => !prev);
//   const toggleMenu = () => setMenuOpen(!menuOpen);

//   return (
//     <div className={`dashboard-page ${isDark ? "dark" : "light"}`}>
//       {/* ===== Sidebar ===== */}
//       <aside className={`app-sidebar ${menuOpen ? "open" : ""}`}>
//         <div className="sidebar-header">
//           <div className="sidebar-logo">🧾</div>
//           <h1 className="sidebar-title">Employee Portal</h1>
//         </div>

//         <div className="sidebar-menu">
//           <nav>
//             {[
//               ["overview", "📊", "Dashboard"],
//               ["profile", "👤", "Profile"],
//               ["attendance", "📝", "Attendance"],
//               ["loans", "💰", "Loans"],
//               ["timesheet", "⏱️", "Timesheet"],
//               ["leave", "📅", "Leave Management"],
//               ["announcements", "📢", "Announcements"],    
//                         // 🔥 Removed announcements
//             ].map(([key, icon, label]) => (
//               <button
//                 key={key}
//                 className={activeTab === key ? "menu-item active" : "menu-item"}
//                 onClick={() => {
//                   setActiveTab(key);
//                   setMenuOpen(false);
//                 }}
//               >
//                 <span className="menu-icon">{icon}</span>
//                 {label}
//               </button>
//             ))}
//           </nav>
//         </div>

//         <div className="sidebar-footer">
//           <button onClick={handleLogout} className="logout-sidebar-btn">
//             <span className="menu-icon">🚪</span> Logout
//           </button>
//         </div>
//       </aside>

//       {/* ===== Main Content ===== */}
//       <main className="dashboard-main">
//         <div className="top-bar">
//           <div className="menu-toggle" onClick={toggleMenu}>
//             ☰
//           </div>
//           <div className="theme-toggle">
//             <button onClick={toggleTheme} className="theme-btn">
//               {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
//             </button>
//             <span className="user-role">
//               {user?.role
//                 ? `${user.role === "Employee" ? "Employee" : "Admin"} - ${
//                     user.firstName || "User"
//                   }`
//                 : ""}
//             </span>
//           </div>
//         </div>

//         <div className="employee-dashboard container">
//           {activeTab === "overview" && (
//   <>
//     <div className="dashboard-header">
//       <h1>Dashboard</h1>
//       <p className="subtitle">
//         Welcome back — here's your overview
//       </p>
//     </div>

//     {/* ===== Top Stats Cards ===== */}
//     <div className="overview-grid">
//       <div className="stat-card">
//         <h4>This Month Present</h4>
//         <div className="stat-value">{daysLogged}</div>
//         <p className="stat-sub" style={{ fontSize: "30px" }}>Days logged</p>

//         {/* <p className="stat-sub">Days logged</p> */}
//       </div>

//       <div className="stat-card">
//         <h4>Leaves Taken</h4>
//         <div className="stat-value">{leavesTaken}</div>
//         {/* <p className="stat-sub">Approved Leaves</p> */}
//         <p className="stat-sub" style={{ fontSize: "30px" }}>Approved Leaves</p>

//       </div>

//       <div className="stat-card">
//         <h4>Approved Loans</h4>
//         <div className="stat-value">{loanSummary.approved}</div>
//         {/* <p className="stat-sub">Total Approved</p> */}
//         <p className="stat-sub" style={{ fontSize: "30px" }}>Total Approved</p>

//       </div>

//       <div className="stat-card">
//         <h4>Total Hours</h4>
//         <div className="stat-value">{totalHours}</div>
//         {/* <p className="stat-sub">This month</p> */}
//         <p className="stat-sub" style={{ fontSize: "30px" }}>This month</p>

//       </div>
//     </div>

//     {/* ===== Charts Grid (2 columns) ===== */}
//     <div className="charts-container">
//       {/* Loan Status Chart */}
//       <section className="chart-panel">
//         <h3>Loan Status Overview</h3>
//         <div className="chart-content">
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={[
//                   { name: "Approved", value: loanSummary.approved || 0 },
//                   { name: "Pending", value: loanSummary.pending || 0 },
//                   { name: "Rejected", value: loanSummary.rejected || 0 },
//                 ]}
//                 dataKey="value"
//                 nameKey="name"
//                 cx="50%"
//                 cy="50%"
//                 outerRadius={90}
//                 label
//                 labelLine
//               >
//                 {PIE_COLORS.map((color, idx) => (
//                   <Cell key={idx} fill={color} />
//                 ))}
//               </Pie>
//               <Legend 
//                 verticalAlign="bottom" 
//                 height={50}
//                 iconType="circle"
//               />
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>
//       </section>

//       {/* Attendance Chart */}
//       <section className="chart-panel">
//         <h3>Weekly Attendance</h3>
//         <div className="chart-content">
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={attendanceSummary}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis 
//                 dataKey="date"
//                 tick={{ fontSize: 12 }}
//               />
//               <YAxis 
//                 tick={{ fontSize: 12 }}
//               />
//               <Tooltip />
//               <Bar
//                 dataKey="hoursWorked"
//                 fill="#3b82f6"
//                 radius={[8, 8, 0, 0]}
//                 maxBarSize={40}
//               />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </section>
//     </div>
//   </>
// )}

//           {activeTab === "profile" && <EmployeeProfile />}
//           {activeTab === "attendance" && <EmployeeAttendance />}
//           {activeTab === "loans" && (
//             <EmployeeLoans
//               onLoansUpdated={fetchLoanSummary}
//               loanSummary={loanSummary}
//             />
//           )}
//           {activeTab === "timesheet" && <EmployeeTimesheet />}
//           {activeTab === "leave" && <EmployeeLeaves />}
//           {activeTab === "announcements" && <Announcements />}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default DashboardPage;
import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
//import Header from "../Common/Header";
import EmployeeProfile from "../Common/EmployeeProfile";
import EmployeeLeaves from "./EmployeeLeaves";
import EmployeeLoans from "./EmployeeLoans";
import Announcements from "../Common/Announcements";
import EmployeeTimesheet from "./EmployeeTimesheet";
import EmployeeAttendance from "./EmployeeAttendance";

import { attendanceService } from "../../services/attendanceService";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from "recharts";
import "../../../src/App.css";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [attendanceSummary, setAttendanceSummary] = useState([]);
  const [loanSummary, setLoanSummary] = useState({
    totalLoans: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
  });
  const [leaveSummary, setLeaveSummary] = useState([]);

  const PIE_COLORS = ["#10b981", "#f59e0b", "#ef4444"];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ===== Toggle Menu =====
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    // Prevent body scroll when menu is open on mobile
    if (!menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  // ===== Close Menu =====
  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  // ===== Handle Menu Item Click =====
  const handleMenuClick = (tabKey) => {
    setActiveTab(tabKey);
    // Close menu on mobile after clicking
    if (window.innerWidth <= 1024) {
      closeMenu();
    }
  };

  // ===== Close menu on window resize if screen becomes larger =====
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        closeMenu();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ===== Cleanup body overflow on unmount =====
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // ===== Fetch Loan Summary =====
  const fetchLoanSummary = async () => {
    if (!user?.employeeId) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/loans/my-loans/${user.employeeId}`
      );
      if (!res.ok) throw new Error(`Loan fetch failed (${res.status})`);

      const data = await res.json();
      console.log("✅ Loan data fetched successfully:", data);

      const loans = Array.isArray(data) ? data : data.loans || [];

      // Match lowercase values from DB
      const approved = loans.filter((l) => l.status === "approved").length;
      const pending = loans.filter((l) => l.status === "pending").length;
      const rejected = loans.filter((l) => l.status === "rejected").length;

      setLoanSummary({
        totalLoans: loans.length,
        approved,
        pending,
        rejected,
      });
    } catch (err) {
      console.error("❌ Loan fetch error:", err.message);
    }
  };

  // ===== Fetch Dashboard Data =====
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!user?.employeeId) return;

        console.log("📥 Fetching attendance for employee:", user.employeeId);

        const attendanceRes =
          await attendanceService.getAttendanceByEmployeeId(user.employeeId);
        let attendanceData = Array.isArray(attendanceRes.attendance)
          ? attendanceRes.attendance
          : Array.isArray(attendanceRes)
          ? attendanceRes
          : [];

        attendanceData = attendanceData.map((a) => ({
          ...a,
          hoursWorked:
            a.totalWorked && a.totalWorked !== "N/A"
              ? parseFloat(a.totalWorked.split(" ")[0])
              : 0,
        }));

        setAttendanceSummary(attendanceData);

        const leaveRes = await fetch(
          `http://localhost:5000/api/leave/employee/${user.employeeId}`
        ).then((r) => r.json());
        setLeaveSummary(leaveRes);

        await fetchLoanSummary();
      } catch (err) {
        console.error("❌ Error fetching dashboard data:", err.message);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, [user]);

  // ===== Metrics =====
  const totalHours = attendanceSummary.reduce(
    (sum, record) => sum + (record.hoursWorked || 0),
    0
  );

  const daysLogged = attendanceSummary.filter(
    (a) => a.status === "Present"
  ).length;

  const leavesTaken = Array.isArray(leaveSummary)
    ? leaveSummary.filter(l => l.approved === "approved").length
    : 0;

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="employee-wrapper">
      <div className={`dashboard-page ${isDark ? "dark" : "light"}`}>
        {/* ===== Sidebar ===== */}
        <aside className={`app-sidebar ${menuOpen ? "active" : ""}`}>
          <div className="sidebar-header">
            <div className="sidebar-logo">🧾</div>
            <h1 className="sidebar-title">Employee Portal</h1>
          </div>

          <div className="sidebar-menu">
            <nav>
              {[
                ["overview", "📊", "Dashboard"],
                ["profile", "👤", "Profile"],
                ["attendance", "📝", "Attendance"],
                ["loans", "💰", "Loans"],
                ["timesheet", "⏱️", "Timesheet"],
                ["leave", "📅", "Leave Management"],
                ["announcements", "📢", "Announcements"],
              ].map(([key, icon, label]) => (
                <button
                  key={key}
                  className={activeTab === key ? "menu-item active" : "menu-item"}
                  onClick={() => handleMenuClick(key)}
                >
                  <span className="menu-icon">{icon}</span>
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div className="sidebar-footer">
            <button onClick={handleLogout} className="logout-sidebar-btn">
              <span className="menu-icon">🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* ===== Sidebar Overlay (for mobile) ===== */}
        {menuOpen && (
          <div 
            className={`sidebar-overlay ${menuOpen ? "active" : ""}`}
            onClick={closeMenu}
          />
        )}

        {/* ===== Main Content ===== */}
        <main className="dashboard-main">
          <div className="top-bar">
            <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
              ☰
            </button>
            <div className="theme-toggle">
              <button onClick={toggleTheme} className="theme-btn">
                {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
              </button>
              <span className="user-role">
                {user?.role
                  ? `${user.role === "Employee" ? "Employee" : "Admin"} - ${
                      user.firstName && user.lastName
                        ? `${user.firstName} ${user.lastName}`
                        : user.name || user.firstName || "User"
                    }`
                  : ""}
              </span>
            </div>
          </div>

          <div className="employee-dashboard container">
            {activeTab === "overview" && (
              <>
                <div className="dashboard-header">
                  <h1>Dashboard</h1>
                  <p className="subtitle">
                    Welcome back — here's your overview
                  </p>
                </div>

                {/* ===== Top Stats Cards ===== */}
                <div className="overview-grid">
                  <div className="stat-card">
                    <h4>This Month Present</h4>
                    <div className="stat-value">{daysLogged}</div>
                    <p className="stat-sub">Days logged</p>
                  </div>

                  <div className="stat-card">
                    <h4>Leaves Taken</h4>
                    <div className="stat-value">{leavesTaken}</div>
                    <p className="stat-sub">Approved Leaves</p>
                  </div>

                  <div className="stat-card">
                    <h4>Approved Loans</h4>
                    <div className="stat-value">{loanSummary.approved}</div>
                    <p className="stat-sub">Total Approved</p>
                  </div>

                  <div className="stat-card">
                    <h4>Total Hours</h4>
                    <div className="stat-value">{totalHours}</div>
                    <p className="stat-sub">This month</p>
                  </div>
                </div>

                {/* ===== Charts Grid (2 columns) ===== */}
                <div className="charts-container">
                  {/* Loan Status Chart */}
                  <section className="chart-panel">
                    <h3>Loan Status Overview</h3>
                    <div className="chart-content">
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={[
                              { name: "Approved", value: loanSummary.approved || 0 },
                              { name: "Pending", value: loanSummary.pending || 0 },
                              { name: "Rejected", value: loanSummary.rejected || 0 },
                            ]}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            label
                            labelLine
                          >
                            {PIE_COLORS.map((color, idx) => (
                              <Cell key={idx} fill={color} />
                            ))}
                          </Pie>
                          <Legend 
                            verticalAlign="bottom" 
                            height={50}
                            iconType="circle"
                          />
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </section>

                  {/* Attendance Chart */}
                  <section className="chart-panel">
                    <h3>Weekly Attendance</h3>
                    <div className="chart-content">
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={attendanceSummary}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis 
                            dataKey="date"
                            tick={{ fontSize: 12 }}
                          />
                          <YAxis 
                            tick={{ fontSize: 12 }}
                          />
                          <Tooltip />
                          <Bar
                            dataKey="hoursWorked"
                            fill="#3b82f6"
                            radius={[8, 8, 0, 0]}
                            maxBarSize={40}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </section>
                </div>
              </>
            )}

            {activeTab === "profile" && <EmployeeProfile />}
            {activeTab === "attendance" && <EmployeeAttendance />}
            {activeTab === "loans" && (
              <EmployeeLoans
                onLoansUpdated={fetchLoanSummary}
                loanSummary={loanSummary}
              />
            )}
            {activeTab === "timesheet" && <EmployeeTimesheet />}
            {activeTab === "leave" && <EmployeeLeaves />}
            {activeTab === "announcements" && <Announcements />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;