import React, { useState } from "react";
import {
  Container,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
} from "@mui/material";

// ✅ Dummy Projects with Employees
const projects = [
  {
    id: 1,
    name: "Highway Construction",
    employees: ["Ramesh", "Suresh", "Mahesh"],
  },
  {
    id: 2,
    name: "Bridge Project",
    employees: ["Anil", "Sunil", "Kamal"],
  },
  {
    id: 3,
    name: "Mall Building",
    employees: ["Amit", "Rajesh", "Deepak"],
  },
];

const Attendance = () => {
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]); // ✅ Today by default
  const [attendanceType, setAttendanceType] = useState("");
  const [overtime, setOvertime] = useState("");
  const [paymentRemark, setPaymentRemark] = useState("");
  const [advancedPayment, setAdvancedPayment] = useState("");
  const [records, setRecords] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProject || !selectedEmployee || !date || !attendanceType) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    const newRecord = {
      id: Date.now(),
      project: projects.find((p) => p.id === parseInt(selectedProject))?.name,
      employee: selectedEmployee,
      date,
      attendanceType,
      overtime,
      paymentRemark,
      advancedPayment,
    };

    setRecords([...records, newRecord]);

    // reset
    setSelectedEmployee("");
    setDate(new Date().toISOString().split("T")[0]); // ✅ Reset to today
    setAttendanceType("");
    setOvertime("");
    setPaymentRemark("");
    setAdvancedPayment("");
  };

  return (
    <Container maxWidth="md" style={{ marginTop: 120, marginBottom: 120  }}>
      <Typography variant="h4" gutterBottom>
        📌 Employee Attendance
      </Typography>

      {/* Attendance Form */}
      <Paper style={{ padding: "20px", marginBottom: "40px" }}>
        <form onSubmit={handleSubmit}>
          <FormControl fullWidth style={{ marginBottom: "20px" }}>
            <InputLabel>Project</InputLabel>
            <Select
              value={selectedProject}
              onChange={(e) => {
                setSelectedProject(e.target.value);
                setSelectedEmployee("");
              }}
            >
              {projects.map((project) => (
                <MenuItem key={project.id} value={project.id}>
                  {project.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth style={{ marginBottom: "20px" }} disabled={!selectedProject}>
            <InputLabel>Employee</InputLabel>
            <Select
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
            >
              {selectedProject &&
                projects
                  .find((p) => p.id === parseInt(selectedProject))
                  ?.employees.map((emp, i) => (
                    <MenuItem key={i} value={emp}>
                      {emp}
                    </MenuItem>
                  ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            type="date"
            label="Date"
            InputLabelProps={{ shrink: true }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ marginBottom: "20px" }}
          />

          <FormControl fullWidth style={{ marginBottom: "20px" }}>
            <InputLabel>Attendance Type</InputLabel>
            <Select
              value={attendanceType}
              onChange={(e) => setAttendanceType(e.target.value)}
            >
              {/* <MenuItem value="Present">Present</MenuItem> */}
              <MenuItem value="Absent">Absent</MenuItem>
              <MenuItem value="Half Day">Half Day</MenuItem>
              <MenuItem value="Full Day">Full Day</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            type="number"
            label="Overtime (hours)"
            value={overtime}
            onChange={(e) => setOvertime(e.target.value)}
            style={{ marginBottom: "20px" }}
          />

          <TextField
            fullWidth
            type="number"
            label="Advanced Payment"
            value={advancedPayment}
            onChange={(e) => setAdvancedPayment(e.target.value)}
            style={{ marginBottom: "20px" }}
          />

          <TextField
            fullWidth
            multiline
            rows={2}
            label="Payment Remark"
            value={paymentRemark}
            onChange={(e) => setPaymentRemark(e.target.value)}
            style={{ marginBottom: "20px" }}
          />

          <Button variant="contained" color="primary" type="submit" fullWidth>
            Save Attendance
          </Button>
        </form>
      </Paper>

      {/* Records Table
      <Typography variant="h5" gutterBottom>
        📋 Attendance Records
      </Typography>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Project</TableCell>
              <TableCell>Employee</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Overtime</TableCell>
              <TableCell>Advanced Payment</TableCell>
              <TableCell>Payment Remark</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {records.map((rec) => (
              <TableRow key={rec.id}>
                <TableCell>{rec.project}</TableCell>
                <TableCell>{rec.employee}</TableCell>
                <TableCell>{rec.date}</TableCell>
                <TableCell>{rec.attendanceType}</TableCell>
                <TableCell>{rec.overtime || "0"} hrs</TableCell>
                <TableCell>{rec.advancedPayment || "0"}</TableCell>
                <TableCell>{rec.paymentRemark}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper> */}
    </Container>
  );
};

export default Attendance;
