// src/components/Feedback.jsx
import React, { useState } from "react";
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Stack,
  Rating,
} from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Feedback = () => {
  const [feedback, setFeedback] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    if (!feedback.trim()) {
      toast.error("⚠️ Please enter your feedback!");
      return;
    }

    // For MVP, we'll just console log
    console.log({ feedback, email, rating });

    toast.success("✅ Feedback submitted successfully!");

    // Reset form
    setFeedback("");
    setEmail("");
    setRating(0);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
      <Paper sx={{ p: 4, borderRadius: 2, boxShadow: 3 }}>
        <Typography variant="h5" gutterBottom align="center">
          📝 Feedback
        </Typography>

        <Stack spacing={3}>
          <TextField
            label="Your Feedback"
            multiline
            rows={4}
            fullWidth
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />

          <TextField
            label="Email (optional)"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Stack direction="row" spacing={1} alignItems="center">
            <Typography>Rate your experience:</Typography>
            <Rating
              name="rating"
              value={rating}
              onChange={(event, newValue) => {
                setRating(newValue);
              }}
            />
          </Stack>

          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Submit Feedback
          </Button>
        </Stack>
      </Paper>
      <ToastContainer position="top-right" autoClose={3000} />
    </Container>
  );
};

export default Feedback;
