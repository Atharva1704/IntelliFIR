import React from "react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import MySvgImage from "../../assets/homepageSVG.svg?react";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="all-main-div">
      <Navbar />
      <div className="mainDiv">
        <div className="home-title">
          <h1 className="text-3xl md:text-5xl mt-4 font-bold text-[#4782ea]">
            {" "}
            || सत्यमेव जयते: || Truth Always Triumphs!
          </h1>
        </div>
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-10 lg:gap-20">
          {" "}
          <div className="flex flex-col w-full lg:w-[40%] text-center lg:text-left gap-4 text-[#4d70ad]">
            {" "}
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              {" "}
              Empowering Citizens, Supporting Police: Smarter FIR Management.
            </h1>
            <h2 className="text-lg md:text-xl leading-relaxed">
              {" "}
              Tired of navigating complex legal processes? We've got you
              covered. File your FIR complaint easily, and let our algorithm do
              the heavy lifting by accurately assigning relevant IPCs.
            </h2>
            <h2 className="text-lg md:text-xl leading-relaxed pb-4">
              {" "}
              We believe in simplifying the path to justice for
              everyone—citizens and police alike.
            </h2>
            <Button
              variant="contained"
              color="primary"
              className="self-center lg:self-start text-lg md:text-xl px-6 py-3"
              onClick={() => navigate("/fir")}
            >
              File Your Complaint Now →
            </Button>
          </div>
          <div className="w-full lg:w-auto flex justify-center">
            {" "}
            <MySvgImage height={500} width={500} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
