export interface FacultyRecord {
  id: number;
  name: string;
  department: string;
  branch: string;
  qualification: string;
  joiningDate: string;
  month: string;
  year: number;
  contact: string;
  status: "Active" | "Inactive";
}

export const facultyData: FacultyRecord[] = [
  { id: 1, name: "Dr. Rajesh Kumar", department: "Computer Science", branch: "CSE", qualification: "Ph.D.", joiningDate: "2023-07-15", month: "July", year: 2023, contact: "9876543210", status: "Active" },
  { id: 2, name: "Er. Simran Kaur", department: "Electronics", branch: "ECE", qualification: "M.Tech", joiningDate: "2023-08-01", month: "August", year: 2023, contact: "9876543211", status: "Active" },
  { id: 3, name: "Dr. Amit Sharma", department: "Mechanical", branch: "ME", qualification: "Ph.D.", joiningDate: "2022-01-10", month: "January", year: 2022, contact: "9876543212", status: "Active" },
  { id: 4, name: "Er. Priya Singh", department: "Civil", branch: "CE", qualification: "M.Tech", joiningDate: "2023-02-20", month: "February", year: 2023, contact: "9876543213", status: "Active" },
  { id: 5, name: "Dr. Harpreet Kaur", department: "Computer Science", branch: "CSE", qualification: "Ph.D.", joiningDate: "2022-07-01", month: "July", year: 2022, contact: "9876543214", status: "Inactive" },
  { id: 6, name: "Er. Mandeep Singh", department: "Information Technology", branch: "IT", qualification: "M.Tech", joiningDate: "2024-01-15", month: "January", year: 2024, contact: "9876543215", status: "Active" },
  { id: 7, name: "Dr. Neha Gupta", department: "Electronics", branch: "ECE", qualification: "Ph.D.", joiningDate: "2022-03-10", month: "March", year: 2022, contact: "9876543216", status: "Active" },
  { id: 8, name: "Er. Gurpreet Kaur", department: "Computer Science", branch: "CSE", qualification: "M.Tech", joiningDate: "2024-02-01", month: "February", year: 2024, contact: "9876543217", status: "Active" },
  { id: 9, name: "Dr. Vikram Patel", department: "Mechanical", branch: "ME", qualification: "Ph.D.", joiningDate: "2023-09-15", month: "September", year: 2023, contact: "9876543218", status: "Active" },
  { id: 10, name: "Er. Amandeep Kaur", department: "Civil", branch: "CE", qualification: "M.Tech", joiningDate: "2022-06-20", month: "June", year: 2022, contact: "9876543219", status: "Inactive" },
  { id: 11, name: "Dr. Sukhwinder Singh", department: "Information Technology", branch: "IT", qualification: "Ph.D.", joiningDate: "2023-11-01", month: "November", year: 2023, contact: "9876543220", status: "Active" },
  { id: 12, name: "Er. Jasleen Kaur", department: "Computer Science", branch: "CSE", qualification: "M.Tech", joiningDate: "2024-03-10", month: "March", year: 2024, contact: "9876543221", status: "Active" },
];

export const branches = ["CSE", "ECE", "ME", "CE", "IT"];
export const years = [2022, 2023, 2024];
export const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export interface AuditLog {
  id: number;
  timestamp: string;
  user: string;
  action: "Add" | "Edit" | "Delete";
  details: string;
}

export const auditLogs: AuditLog[] = [
  { id: 1, timestamp: "2024-03-10 14:23:05", user: "Admin", action: "Add", details: "Added faculty: Er. Jasleen Kaur (CSE)" },
  { id: 2, timestamp: "2024-02-01 09:15:30", user: "Admin", action: "Add", details: "Added faculty: Er. Gurpreet Kaur (CSE)" },
  { id: 3, timestamp: "2024-01-15 11:45:12", user: "Admin", action: "Add", details: "Added faculty: Er. Mandeep Singh (IT)" },
  { id: 4, timestamp: "2023-12-20 16:30:00", user: "Dr. Rajesh", action: "Edit", details: "Updated contact for Dr. Amit Sharma" },
  { id: 5, timestamp: "2023-11-05 10:00:45", user: "Admin", action: "Delete", details: "Removed faculty: Er. Ramandeep (ECE)" },
  { id: 6, timestamp: "2023-10-18 13:22:10", user: "Admin", action: "Edit", details: "Updated status for Dr. Harpreet Kaur to Inactive" },
  { id: 7, timestamp: "2023-09-15 08:55:33", user: "Admin", action: "Add", details: "Added faculty: Dr. Vikram Patel (ME)" },
];

export interface SystemUser {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Operator" | "Viewer";
  lastLogin: string;
  status: "Active" | "Disabled";
}

export const systemUsers: SystemUser[] = [
  { id: 1, name: "Admin User", email: "admin@ptu.ac.in", role: "Admin", lastLogin: "2024-03-10 14:23", status: "Active" },
  { id: 2, name: "Dr. Rajesh Kumar", email: "rajesh@ptu.ac.in", role: "Operator", lastLogin: "2024-03-09 10:15", status: "Active" },
  { id: 3, name: "Office Staff", email: "staff@ptu.ac.in", role: "Viewer", lastLogin: "2024-02-28 16:30", status: "Active" },
  { id: 4, name: "Former Admin", email: "old@ptu.ac.in", role: "Admin", lastLogin: "2023-06-15 09:00", status: "Disabled" },
];

export interface BackupRecord {
  id: number;
  timestamp: string;
  size: string;
  type: "Manual" | "Automatic";
  status: "Completed" | "Failed";
}

export const backupRecords: BackupRecord[] = [
  { id: 1, timestamp: "2024-03-10 02:00:00", size: "4.2 MB", type: "Automatic", status: "Completed" },
  { id: 2, timestamp: "2024-03-09 02:00:00", size: "4.1 MB", type: "Automatic", status: "Completed" },
  { id: 3, timestamp: "2024-03-08 14:30:00", size: "4.1 MB", type: "Manual", status: "Completed" },
  { id: 4, timestamp: "2024-03-07 02:00:00", size: "4.0 MB", type: "Automatic", status: "Failed" },
  { id: 5, timestamp: "2024-03-06 02:00:00", size: "3.9 MB", type: "Automatic", status: "Completed" },
];
