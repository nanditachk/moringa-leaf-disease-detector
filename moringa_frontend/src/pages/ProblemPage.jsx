// src/pages/ProblemPage.jsx
import React from "react";

export default function ProblemPage() {
  const unhealthyLeaves = [
    "/assets/unhealthy1.jpeg",
    "/assets/unhealthy2.jpeg",
    "/assets/unhealthy3.jpeg",
    "/assets/unhealthy4.jpeg"
  ];

  const healthyLeaves = [
    "/assets/healthy1.jpeg",
    "/assets/healthy2.jpeg",
    "/assets/healthy3.jpeg",
    "/assets/healthy4.jpeg"
  ];

  return (
    <div className="bg-[#f5f0e1] text-gray-800">
      {/* Problem Statement */}
      <section className="p-8 md:p-16 max-w-6xl mx-auto animate-fadeIn">
        <h1 className="text-4xl font-bold text-green-800 mb-6">
          The Problem
        </h1>
        <p className="text-lg mb-4 leading-relaxed">
          While AI has revolutionized agriculture through disease detection in crops like rice,
          wheat, and maize, moringa remains far behind in this field due to a lack of publicly
          available datasets. Without proper representation, AI models cannot be trained to
          identify moringa leaf diseases accurately — a gap that affects farmers and
          agricultural researchers alike.
        </p>
        <p className="text-lg leading-relaxed">
          We are deeply grateful to{" "}
          <strong>
            Zilan, MD Abul Hasnat; Biswas, Niloy; Mojumdar, Mayen Uddin (2024)
          </strong>
          , for their contribution in creating the{" "}
          <em>
            “Moringa Tree Leaves Dataset for Botanical and Agricultural Analysis”
          </em>, published on Mendeley Data (V1, DOI:{" "}
          <a
            href="https://doi.org/10.17632/zc4vdgph9b.1"
            className="text-green-800 underline"
          >
            10.17632/zc4vdgph9b.1
          </a>
          ). This dataset serves as a stepping stone for AI-based moringa disease detection.
        </p>
      </section>

      {/* Unhealthy Leaves */}
      <section className="p-8 md:p-16 bg-green-50 rounded-lg max-w-6xl mx-auto shadow-md mb-12 animate-fadeIn delay-200">
        <h2 className="text-3xl font-semibold text-green-700 mb-4">
          Unhealthy Moringa Leaves — Symptoms
        </h2>
        <ul className="list-disc pl-6 text-gray-700 mb-6">
          <li>Yellowing of leaf edges</li>
          <li>Dark brown or black spots</li>
          <li>Wilting and curling of leaves</li>
          <li>Powdery or mold-like surface on leaves</li>
        </ul>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {unhealthyLeaves.map((src, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl bg-white"
            >
              <img
                src={src}
                alt={`Unhealthy leaf ${index + 1}`}
                className="w-full h-48 object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Healthy Leaves */}
      <section className="p-8 md:p-16 bg-green-100 rounded-lg max-w-6xl mx-auto shadow-md mb-12 animate-fadeIn delay-400">
        <h2 className="text-3xl font-semibold text-green-700 mb-4">
          Healthy Moringa Leaves — Features
        </h2>
        <ul className="list-disc pl-6 text-gray-700 mb-6">
          <li>Bright green color</li>
          <li>Uniform shape and size</li>
          <li>No visible spots or discoloration</li>
          <li>Smooth, firm texture</li>
        </ul>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {healthyLeaves.map((src, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl bg-white"
            >
              <img
                src={src}
                alt={`Healthy leaf ${index + 1}`}
                className="w-full h-48 object-contain"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
