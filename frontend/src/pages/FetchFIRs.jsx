import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  Collapse,
  Chip,
  Stack,
} from "@mui/material";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar/Navbar";
import { getAllFirs } from "../api/firApi";

const FIRCard = ({ fir }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card
      onClick={() => setIsExpanded(!isExpanded)}
      sx={{
        borderRadius: 3,
        border: "1px solid #e5e7eb",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        cursor: "pointer",
        transition: "all 0.25s ease",
        bgcolor: "#ffffff",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
        },
      }}
    >
      <CardContent>
        {/* Header */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, color: "#111827" }}
          >
            FIR #{fir.fir_id}
          </Typography>

          <Chip
            label={fir.status || "Filed"}
            size="small"
            sx={{
              bgcolor: fir.status === "Filed" ? "#e0f2fe" : "#f3f4f6",
              color: fir.status === "Filed" ? "#0284c7" : "#374151",
              fontWeight: 500,
            }}
          />
        </Stack>

        {/* Main Info */}
        <Typography variant="body2" sx={{ mt: 1.5, color: "#374151" }}>
          <strong>Name:</strong> {fir.name}
        </Typography>

        <Typography variant="body2" sx={{ color: "#374151" }}>
          <strong>Address:</strong> {fir.address}
        </Typography>

        {/* Expandable Section */}
        <Collapse in={isExpanded}>
          <Stack spacing={1.2} sx={{ mt: 2 }}>
            <Typography variant="body2" sx={{ color: "#374151" }}>
              <strong>Complaint:</strong> {fir.complaint}
            </Typography>

            <Typography variant="body2" sx={{ color: "#374151" }}>
              <strong>IPC Section:</strong>{" "}
              <span style={{ color: "#5465FF", fontWeight: 600 }}>
                {fir.ipc_section}
              </span>
            </Typography>

            <Typography variant="caption" sx={{ color: "#6B7280" }}>
              {new Date(fir.date).toLocaleString()}
            </Typography>
          </Stack>
        </Collapse>
      </CardContent>
    </Card>
  );
};

const FIRList = () => {
  const [firs, setFirs] = useState([]);
  const token = useSelector((state) => state.auth.token);
  useEffect(() => {
    const fetchFirs = async () => {
      try {
        const response = await getAllFirs();
        console.log("Res is:", response);
        if (response.success) {
          setFirs(response.data); // Limit to the first 5 FIRs
        } else {
          console.error("Failed to fetch FIRs");
        }
      } catch (error) {
        console.error("Error fetching FIRs:", error);
      }
    };

    fetchFirs();
  }, [token]);

  return (
    <div>
      <Navbar />
      <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">
            Your FIR Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Track and manage all your registered complaints
          </p>
        </div>

        {/* Grid Container */}
        <Grid container spacing={3}>
          {firs.map((fir) => (
            <Grid item xs={12} sm={6} md={4} key={fir._id}>
              <div className="h-full transition-transform duration-200 hover:scale-[1.02]">
                <FIRCard fir={fir} />
              </div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </div>
  );
};

export default FIRList;
