"use client";

import React from "react";
import Navbar from "../components/Navbar";
import UploadForm from "../components/UploadForm";

function page() {
  return (
    <div className="w-full min-h-screen max-w-7xl mx-auto">
      <Navbar />
      <div className="px-3">
        <div className="w-full max-h-150 mt-10 max-w-xl mx-auto rounded-lg">
          <UploadForm />
        </div>
      </div>
    </div>
  );
}

export default page;
