// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const AdminDashboard = () => {
//   const [users, setUsers] = useState([]);

//   // Fetch users from backend
//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/users");
//       setUsers(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/users/${id}`);
//       fetchUsers(); // refresh after deletion
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div style={{ display: "flex", fontFamily: "Arial, sans-serif", height: "100vh" }}>
//       {/* Sidebar */}
//       <div style={{
//         width: "220px", background: "#2c3e50", color: "#fff",
//         display: "flex", flexDirection: "column", padding: "20px"
//       }}>
//         <h2 style={{ marginBottom: "30px" }}>Admin</h2>
//         <a href="#" style={{ color: "#fff", marginBottom: "10px", textDecoration: "none" }}>Dashboard</a>
//         <a href="#" style={{ color: "#fff", marginBottom: "10px", textDecoration: "none" }}>Manage Users</a>
//         <a href="#" style={{ color: "#fff", marginBottom: "10px", textDecoration: "none" }}>Messages</a>
//         <a href="#" style={{ color: "#fff", marginTop: "auto", textDecoration: "none" }}>Logout</a>
//       </div>

//       {/* Main Content */}
//       <div style={{ flex: 1, background: "#ecf0f1", padding: "20px" }}>
//         <h1>Dashboard</h1>

//         {/* Users Table */}
//         <div style={{ marginTop: "30px" }}>
//           <h2>Manage Users</h2>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr style={{ background: "#34495e", color: "#fff" }}>
//                 <th style={{ padding: "10px", border: "1px solid #ddd" }}>ID</th>
//                 <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
//                 <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
//                 <th style={{ padding: "10px", border: "1px solid #ddd" }}>Role</th>
//                 <th style={{ padding: "10px", border: "1px solid #ddd" }}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map(user => (
//                 <tr key={user.id}>
//                   <td style={{ padding: "10px", border: "1px solid #ddd" }}>{user.id}</td>
//                   <td style={{ padding: "10px", border: "1px solid #ddd" }}>{user.name}</td>
//                   <td style={{ padding: "10px", border: "1px solid #ddd" }}>{user.email}</td>
//                   <td style={{ padding: "10px", border: "1px solid #ddd" }}>{user.role}</td>
//                   <td style={{ padding: "10px", border: "1px solid #ddd" }}>
//                     <button onClick={() => handleDelete(user.id)} style={{ padding: "5px 10px", background: "#e74c3c", color: "#fff", border: "none", borderRadius: "5px" }}>Delete</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;


import React from 'react'

const admindashboard = () => {
  return (
    <div>
      Welcome Admin DAshboars
    </div>
  )
}

export default admindashboard
