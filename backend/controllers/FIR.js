// Import the Audio model if you’re storing metadata in MongoDB
import FIR from "../models/FIR.js";
import { sendToAI } from "../services/ai/index.js";
import { getAIProvider } from "../services/ai/provider.js";

// Register an FIR
export const registerFIR = async (req, res) => {
  try {
    console.log("Processing FIR registration...", req.body);
    const {
      aadhar_number,
      name,
      address,
      age,
      mobile_number,
      complaint,
      email,
    } = req.body;

    // Generate unique FIR ID
    const fir_id = `FIR${new Date()
      .toISOString()
      .replace(/[-:.TZ]/g, "")}${Math.floor(Math.random() * 1000)}`;
    console.log("Complaint:", complaint);

    // Generate the IPC section using the Gemini model
    const prompt = `For the Indian context, analyze the following incident and determine the applicable IPC sections:

            Incident: "${complaint}"

            Return the answer strictly in the following format:
            "{IPC_First}, {IPC_Second}, etc."

            Output only the text in this format, without any explanation or additional information.`;

    const provider = getAIProvider();
    console.log("Provider is:", provider);
    const result = await sendToAI(provider, prompt);
    console.log("Result from LLM", result);

    const ipc_section = result || "Not Specified";
    console.log("IPC Section:", ipc_section);

    // Get the current date and time
    const date = new Date().toISOString();

    // Create a new FIR document
    const newFIR = new FIR({
      fir_id,
      aadhar_number,
      name,
      address,
      age,
      mobile_number,
      complaint,
      ipc_section,
      date,
      created_by: email,
    });

    // Save the FIR document to the database
    await newFIR.save();
    console.log("New FIR saved:", newFIR);

    // Send the saved FIR as the response
    res.status(201).json(newFIR);
  } catch (error) {
    // console.error("Error registering FIR:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// Fetch FIR and order them by recent first

export const fetchFIRs = async (req, res) => {
  try {
    const firs = await FIR.find().sort({ date: -1 });
    res.status(200).json({
      success: true,
      message: "FIRs fetched successfully",
      data: firs,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching FIRs",
      error: err.message,
    });
  }
};

export const fetchMyFir = async (req, res) => {
  const { email } = req.query; // Get the email from the query parameter

  try {
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email query parameter is required",
      });
    }

    // Fetch FIRs for the provided email
    const firs = await FIR.find({ created_by: email }).sort({ date: -1 });

    if (firs.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No FIRs found for the provided email",
        data: [],
      });
    }

    res.status(200).json({
      success: true,
      message: "FIRs fetched successfully",
      data: firs,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching FIRs",
      error: err.message,
    });
  }
};
