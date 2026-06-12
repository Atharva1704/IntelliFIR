import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";

import { BookOpen, ChevronDown, HelpCircle } from "lucide-react";
import Navbar from "../Navbar/Navbar";

const IPCDetails = () => {
  const ipcInfo = [
    {
      question: "What is IPC?",
      answer:
        "The Indian Penal Code (IPC) is the main criminal code of India. It defines criminal offenses and punishments.",
    },
    {
      question: "How many sections are there in IPC?",
      answer:
        "IPC contains 511 sections across 23 chapters covering various criminal offenses.",
    },
    {
      question: "What does IPC deal with?",
      answer:
        "It defines crimes such as murder, theft, rape, cheating, and assault along with punishments.",
    },
    {
      question: "What are key IPC sections?",
      answer:
        "Important sections include 302 (murder), 376 (rape), and 420 (cheating).",
    },
    {
      question: "Can IPC be amended?",
      answer:
        "Yes, IPC is periodically amended to reflect societal and legal changes.",
    },
    {
      question: "What is its role in law enforcement?",
      answer:
        "IPC is the primary legal framework used to investigate and prosecute crimes.",
    },
  ];

  return (
    <div className="min-h-screen ">
      <Navbar />

      <Box sx={{ maxWidth: 850, mx: "auto", px: 2, py: 6 }}>
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 justify-center mb-2">
            <BookOpen size={20} color="#4f46e5" />
            <h1 className="text-3xl font-semibold text-gray-900">
              Indian Penal Code (IPC)
            </h1>
          </div>

          <p className="text-center text-gray-500 max-w-xl mx-auto">
            Understand the structure, purpose, and key sections of the IPC in a
            simple format.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {ipcInfo.map((ipc, index) => (
            <Accordion
              key={index}
              disableGutters
              elevation={0}
              sx={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                backgroundColor: "white",
                "&:before": { display: "none" },
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "#d1d5db",
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ChevronDown size={18} color="#6b7280" />}
                sx={{
                  px: 2,
                  py: 1.5,
                  "& .MuiAccordionSummary-content": {
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  },
                }}
              >
                <HelpCircle size={18} color="#4f46e5" />

                <Typography
                  sx={{
                    fontWeight: 500,
                    color: "#111827",
                  }}
                >
                  {ipc.question}
                </Typography>
              </AccordionSummary>

              <AccordionDetails
                sx={{
                  px: 2,
                  pb: 2,
                  color: "#6b7280",
                  lineHeight: 1.6,
                  fontSize: "0.95rem",
                }}
              >
                {ipc.answer}
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </Box>
    </div>
  );
};

export default IPCDetails;
