import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";

import { HelpCircle, ChevronDown } from "lucide-react";
import Navbar from "../Navbar/Navbar";

const FAQs = () => {
  const faqs = [
    {
      question: "What is an FIR?",
      answer:
        "FIR (First Information Report) is the first step in initiating a criminal investigation under Indian law.",
    },
    {
      question: "What sections of IPC are related to FIRs?",
      answer:
        "Sections 154–156 of CrPC govern FIR registration and investigation procedures.",
    },
    {
      question: "How do I file an FIR through this system?",
      answer:
        "Log in, fill complaint details, and submit. The system auto-registers and assigns IPC sections.",
    },
    {
      question: "What is the role of IPC in the legal system?",
      answer:
        "IPC defines criminal offenses and corresponding punishments under Indian law.",
    },
    {
      question: "Can I upload audio with FIR?",
      answer: "Yes, audio evidence can be attached to support your complaint.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <Box sx={{ maxWidth: 800, mx: "auto", px: 2, py: 6 }}>
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-gray-900">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-500 mt-2">
            Everything you need to know about FIR system
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <Accordion
              key={index}
              disableGutters
              elevation={0}
              sx={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                "&:before": { display: "none" },
                overflow: "hidden",
                backgroundColor: "white",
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
                  {faq.question}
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
                {faq.answer}
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </Box>
    </div>
  );
};

export default FAQs;
