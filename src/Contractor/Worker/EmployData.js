import React, { useState } from "react";
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Paper,
  IconButton,
  Box,
  Stack,
} from "@mui/material";
import { Edit, Delete, Print, Call } from "@mui/icons-material";

const WorkerDetails = () => {
  const [workers, setWorkers] = useState([
    {
      id: 1,
      name: "Ramesh",
      phone: "9876543210",
      aadhaar: "1234-5678-9012",
      address: "Raipur",
      joining: "2025-09-01",
    },
    {
      id: 2,
      name: "Suresh",
      phone: "9123456780",
      aadhaar: "2345-6789-0123",
      address: "Bilaspur",
      joining: "2025-09-05",
    },
  ]);

  const [open, setOpen] = useState(false);
  const [editWorkerId, setEditWorkerId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    aadhaar: "",
    address: "",
    joining: "",
  });

  const handleOpen = (worker = null) => {
    if (worker) {
      setEditWorkerId(worker.id);
      setForm(worker);
    } else {
      setEditWorkerId(null);
      setForm({ name: "", phone: "", aadhaar: "", address: "", joining: "" });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setForm({ name: "", phone: "", aadhaar: "", address: "", joining: "" });
    setEditWorkerId(null);
  };

  const handleSave = () => {
    if (!form.name || !form.phone || !form.address || !form.joining) return;

    if (editWorkerId) {
      setWorkers(
        workers.map((w) =>
          w.id === editWorkerId ? { ...form, id: editWorkerId } : w
        )
      );
    } else {
      setWorkers([...workers, { ...form, id: workers.length + 1 }]);
    }
    handleClose();
  };

  const handleDelete = (id) => {
    setWorkers(workers.filter((w) => w.id !== id));
  };

  const handlePrint = (worker, index) => {
    const printContent = `
    <html>
      <head>
        <title>Worker Details</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h2 { text-align: center; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #000; padding: 8px; text-align: center; }
          th { background-color: #f2f2f2; }
        </style>
      </head>
      <body>
        <h2>👷 Worker Details</h2>
        <table>
          <thead>
            <tr>
              <th>Serial No</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Aadhaar</th>
              <th>Address / Gaon</th>
              <th>Joining Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${index + 1}</td>
              <td>${worker.name}</td>
              <td>${worker.phone}</td>
              <td>${worker.aadhaar || "-"}</td>
              <td>${worker.address}</td>
              <td>${worker.joining}</td>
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 10, mb: 12 }} style={{ marginTop: 120 , marginBottom:120}}>
      <Typography variant="h4" gutterBottom>
        👷 Worker Details
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpen()}
        sx={{ mb: 2 }}
      >
        + Add Worker
      </Button>

      {/* Table Container */}
      <TableContainer
        component={Paper}
        sx={{ maxHeight: "70vh", overflow: "auto" }}
      >
        <Box sx={{ minWidth: 900 }}>
          <Table
            stickyHeader
            size="small"
            sx={{ "& th, & td": { whiteSpace: "nowrap", textAlign: "center" } }}
          >
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>ID</b>
                </TableCell>
                <TableCell>
                  <b>Name</b>
                </TableCell>
                <TableCell>
                  <b>Mobile</b>
                </TableCell>
                <TableCell>
                  <b>Aadhaar</b>
                </TableCell>
                <TableCell>
                  <b>Address / Gaon</b>
                </TableCell>
                <TableCell>
                  <b>Joining Date</b>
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
              {workers.map((worker, index) => (
                <TableRow
                  key={worker.id}
                  sx={{ backgroundColor: index % 2 === 0 ? "#fafafa" : "#fff" }}
                >
                  <TableCell>{worker.id}</TableCell>
                  <TableCell>{worker.name}</TableCell>
                  <TableCell>{worker.phone}</TableCell>
                  <TableCell>{worker.aadhaar || "-"}</TableCell>
                  <TableCell>{worker.address}</TableCell>
                  <TableCell>{worker.joining}</TableCell>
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
                        onClick={() => handleOpen(worker)}
                        size="small"
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(worker.id)}
                        size="small"
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="secondary"
                        onClick={() => handlePrint(worker, index)}
                        size="small"
                      >
                        <Print fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="success"
                        href={`tel:${worker.phone}`}
                        size="small"
                      >
                        <Call fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </TableContainer>

      {/* Add/Edit Dialog */}
      {/* Add/Edit Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
            boxShadow: "0px 8px 24px rgba(0,0,0,0.2)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            fontSize: "1.3rem",
            textAlign: "center",
            pb: 1,
            borderBottom: "2px solid #1976d2",
            color: "#0a0f2c",
          }}
        >
          {editWorkerId ? "✏️ Edit Worker" : "➕ Add Worker"}
        </DialogTitle>

        <DialogContent dividers sx={{ mt: 2 }}>
          <Stack spacing={2}>
            <TextField
              label="Name"
              name="name"
              fullWidth
              variant="outlined"
              value={form.name}
              onChange={handleChange}
            />
            <TextField
              label="Mobile Number"
              name="phone"
              fullWidth
              variant="outlined"
              value={form.phone}
              onChange={handleChange}
            />
            <TextField
              label="Aadhaar (optional)"
              name="aadhaar"
              fullWidth
              variant="outlined"
              value={form.aadhaar}
              onChange={handleChange}
            />
            <TextField
              label="Address / Gaon"
              name="address"
              fullWidth
              variant="outlined"
              value={form.address}
              onChange={handleChange}
            />
            <TextField
              label="Joining Date"
              name="joining"
              type="date"
              fullWidth
              value={form.joining}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "flex-end", pr: 2, pb: 2 }}>
          <Button
            onClick={handleClose}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              px: 3,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            sx={{
              textTransform: "none",
              borderRadius: 2,
              px: 3,
              background: "linear-gradient(90deg,#1976d2,#42a5f5)",
              boxShadow: "0px 4px 12px rgba(25,118,210,0.4)",
              "&:hover": {
                background: "linear-gradient(90deg,#1565c0,#1e88e5)",
              },
            }}
          >
            {editWorkerId ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default WorkerDetails;
