// src/pages/TryItYourself.jsx
import React, { useState } from "react";

export default function TryItYourself() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setResult(null);
    setError("");
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleFileChange = (e) => {
    handleFileSelect(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/predict/", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Something went wrong on the server.");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="bg-[#f5f0e1] min-h-screen p-8 font-sans text-gray-800">
      <div className="bg-green-50 p-8 rounded-2xl shadow-md max-w-2xl mx-auto animate-fadeIn">
        <h1 className="text-4xl font-bold text-green-800 mb-4 text-center">
          🌿 Try It Yourself!
        </h1>
        <p className="mb-6 text-lg text-gray-700 text-center">
          Upload a Moringa leaf image and let our AI model tell you if it's healthy or diseased.
        </p>

        {/* File Upload */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label
            className="block border-2 border-dashed border-green-300 rounded-lg p-12 text-center cursor-pointer bg-white hover:bg-green-100 transition"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="max-h-64 mx-auto rounded-lg shadow"
              />
            ) : (
              <span className="text-gray-500 text-lg">
                Click or drag an image here to upload
              </span>
            )}
          </label>

          <button
            type="submit"
            className="w-full bg-green-700 text-white px-6 py-2 rounded-lg shadow-md hover:bg-green-800 transition"
          >
            Predict
          </button>
        </form>

        {/* Prediction Result */}
        {result && (
          <div className="mt-6 p-6 bg-green-100 rounded-lg shadow-md animate-fadeIn">
            <h2 className="text-2xl font-bold text-green-700 mb-2">Prediction Result</h2>
            <p className="text-lg flex items-center gap-2">
              <strong>Class:</strong>{" "}
              {result.class === "Healthy" ? "🍃 Healthy" : "🛑 Unhealthy"}
            </p>
            <p className="text-lg">
              <strong>Confidence:</strong> {result.confidence.toFixed(2)}%
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 mt-3">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${
                  result.class === "Healthy" ? "bg-green-600" : "bg-red-500"
                }`}
                style={{ width: `${result.confidence}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 rounded-lg shadow text-red-700 animate-fadeIn">
            <strong>Error:</strong> {error}
          </div>
        )}
      </div>
    </div>
  );
}
