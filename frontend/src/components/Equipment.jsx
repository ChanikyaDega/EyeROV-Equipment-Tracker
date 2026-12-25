
// import { Pencil, Trash2, PackageSearch } from "lucide-react";
// import StatusBadge from "./StatusBadge";

// function EquipmentTable({
//     equipment,
//     onEdit,
//     onDelete,
//     onStatusChange
// }) {
//     if (equipment.length === 0) {
//         return (
//             <div className="empty-state">
//                 <PackageSearch size={45} />
//                 <h3>No equipment found</h3>
//                 <p>Add your first equipment item to get started.</p>
//             </div>
//         );
//     }

//     return (
//         <div className="table-wrapper">
//             <table className="equipment-table">
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Equipment Name</th>
//                         <th>Type</th>
//                         <th>Status</th>
//                         <th>Change Status</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {equipment.map((item) => (
//                         <tr key={item.id}>
//                             <td>#{item.id}</td>

//                             <td className="equipment-name">
//                                 {item.name}
//                             </td>

//                             <td>{item.type}</td>

//                             <td>
//                                 <StatusBadge status={item.status} />
//                             </td>

//                             <td>
//                                 <select
//                                     className="status-select"
//                                     value={item.status}
//                                     onChange={(event) =>
//                                         onStatusChange(
//                                             item.id,
//                                             event.target.value
//                                         )
//                                     }
//                                 >
//                                     <option value="Available">
//                                         Available
//                                     </option>

//                                     <option value="In Use">
//                                         In Use
//                                     </option>

//                                     <option value="Maintenance">
//                                         Maintenance
//                                     </option>
//                                 </select>
//                             </td>

//                             <td>
//                                 <div className="action-buttons">
//                                     <button
//                                         className="edit-button"
//                                         title="Edit equipment"
//                                         onClick={() => onEdit(item)}
//                                     >
//                                         <Pencil size={17} />
//                                     </button>

//                                     <button
//                                         className="delete-button"
//                                         title="Delete equipment"
//                                         onClick={() => onDelete(item.id)}
//                                     >
//                                         <Trash2 size={17} />
//                                     </button>
//                                 </div>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// }

// export default EquipmentTable;
