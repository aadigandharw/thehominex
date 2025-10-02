import React, { useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
} from "@mui/material";
import { Edit, Delete, Print, Visibility } from "@mui/icons-material";

const dummyRecords = [
  {
    id: 1,
    project: "Highway Construction",
    employee: "Ramesh",
    date: "2025-09-20",
    type: "Full Day",
    overtime: 2,
    advancedPayment: 500,
    paymentRemark: "Paid in advance",
  },
  {
    id: 2,
    project: "Bridge Project",
    employee: "Anil",
    date: "2025-09-20",
    type: "Half Day",
    overtime: 1,
    advancedPayment: 300,
    paymentRemark: "Partial advance",
  },
  {
    id: 3,
    project: "Mall Building",
    employee: "Amit",
    date: "2025-09-20",
    type: "Half Day",
    overtime: 0,
    advancedPayment: 0,
    paymentRemark: "-",
  },
];

const AttendanceRecord = () => {
  const [records, setRecords] = useState(dummyRecords);
  const [open, setOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [isViewMode, setIsViewMode] = useState(false);
  const [form, setForm] = useState({
    project: "",
    employee: "",
    date: "",
    type: "",
    overtime: "",
    advancedPayment: "",
    paymentRemark: "",
  });

  // Open dialog
  const handleOpen = (record = null, viewMode = false) => {
    if (record) {
      setEditRecord(record.id);
      setForm(record);
    } else {
      setEditRecord(null);
      setForm({
        project: "",
        employee: "",
        date: "",
        type: "",
        overtime: "",
        advancedPayment: "",
        paymentRemark: "",
      });
    }
    setIsViewMode(viewMode);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditRecord(null);
    setIsViewMode(false);
    setForm({
      project: "",
      employee: "",
      date: "",
      type: "",
      overtime: "",
      advancedPayment: "",
      paymentRemark: "",
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!form.project || !form.employee || !form.date || !form.type) {
      alert("⚠️ Please fill all required fields!");
      return;
    }
    if (editRecord) {
      setRecords(
        records.map((r) =>
          r.id === editRecord ? { ...form, id: editRecord } : r
        )
      );
    } else {
      setRecords([...records, { ...form, id: Date.now() }]);
    }
    handleClose();
  };

  const handleDelete = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const handlePrint = (record, index) => {
    const printContent = `
      <html>
        <head>
          <title>Attendance Record</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h2 { text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #000; padding: 8px; text-align: center; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h2>📋 Attendance Record</h2>
          <table>
            <thead>
              <tr>
                <th>Serial No</th>
                <th>Project</th>
                <th>Employee</th>
                <th>Date</th>
                <th>Type</th>
                <th>Overtime</th>
                <th>Advanced Payment</th>
                <th>Payment Remark</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${index + 1}</td>
                <td>${record.project}</td>
                <td>${record.employee}</td>
                <td>${record.date}</td>
                <td>${record.type}</td>
                <td>${record.overtime || 0} hrs</td>
                <td>₹${record.advancedPayment || 0}</td>
                <td>${record.paymentRemark || "-"}</td>
              </tr>
            </tbody>
          </table>
        </body>
      </html>
    `;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 12, mb: 12 }} style={{marginTop:120 , marginBottom:120}}>
      <Typography variant="h4" gutterBottom>
        📋 Attendance Records
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ maxHeight: "70vh", overflow: "auto" }}
      >
        <Box sx={{ minWidth: 950 }}>
          <Table
            stickyHeader
            size="small"
            sx={{ "& th, & td": { textAlign: "center" } }}
          >
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>Project</b>
                </TableCell>
                <TableCell>
                  <b>Employee</b>
                </TableCell>
                <TableCell>
                  <b>Date</b>
                </TableCell>
                <TableCell>
                  <b>Type</b>
                </TableCell>
                <TableCell>
                  <b>Overtime</b>
                </TableCell>
                <TableCell>
                  <b>Advanced Payment</b>
                </TableCell>
                <TableCell>
                  <b>Payment Remark</b>
                </TableCell>
                <TableCell
                  sx={{
                    position: "sticky",
                    right: 0,
                    backgroundColor: "#f0f0f0", // light blue
                    zIndex: 2, // thoda zIndex jyada rakhna header ke liye
                  }}
                >
                  <b>Action</b>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {records.map((rec, index) => (
                <TableRow
                  key={rec.id}
                  sx={{ backgroundColor: index % 2 === 0 ? "#fafafa" : "#fff" }}
                >
                  <TableCell>{rec.project}</TableCell>
                  <TableCell>{rec.employee}</TableCell>
                  <TableCell>{rec.date}</TableCell>
                  <TableCell>{rec.type}</TableCell>
                  <TableCell>{rec.overtime || 0} hrs</TableCell>
                  <TableCell>{rec.advancedPayment || 0}</TableCell>
                  <TableCell>{rec.paymentRemark}</TableCell>
                  <TableCell
                    sx={{
                      position: "sticky",
                      right: 0,
                      backgroundColor: "#f0f0f0",
                      zIndex: 1,
                    }}
                  >
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                      <IconButton
                        color="primary"
                        size="small"
                        onClick={() => handleOpen(rec, false)}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="info"
                        size="small"
                        onClick={() => handleOpen(rec, true)}
                      >
                        <Visibility fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleDelete(rec.id)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="secondary"
                        size="small"
                        onClick={() => handlePrint(rec, index)}
                      >
                        <Print fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </TableContainer>

      {/* Add/Edit/View Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {isViewMode
            ? "View Attendance Record"
            : editRecord
            ? "Edit Attendance Record"
            : "Add Attendance Record"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {[
              "project",
              "employee",
              "date",
              "type",
              "overtime",
              "advancedPayment",
              "paymentRemark",
            ].map((field) => (
              <TextField
                key={field}
                label={
                  field === "type"
                    ? "Attendance Type"
                    : field.charAt(0).toUpperCase() + field.slice(1)
                }
                name={field}
                type={
                  field.includes("date")
                    ? "date"
                    : field.includes("Payment") || field.includes("overtime")
                    ? "number"
                    : "text"
                }
                fullWidth
                InputLabelProps={field.includes("date") ? { shrink: true } : {}}
                value={form[field]}
                onChange={handleChange}
                disabled={isViewMode}
              />
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
          {!isViewMode && (
            <Button onClick={handleSave} variant="contained" color="primary">
              {editRecord ? "Update" : "Add"}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AttendanceRecord;
