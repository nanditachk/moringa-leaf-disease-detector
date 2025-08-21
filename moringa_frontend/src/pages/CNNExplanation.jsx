// src/pages/CNNExplanation.jsx
import React from "react";

export default function CNNExplanation() {
  return (
    <div className="bg-[#f5f0e1] text-gray-800 font-sans p-6 md:p-10 space-y-8">

      {/* Page Title */}
      <section className="bg-green-50 p-8 md:p-12 rounded-2xl shadow-md animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-4">
          Understanding CNNs
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          Convolutional Neural Networks (CNNs) are a type of artificial intelligence 
          designed to help computers “see” and understand images — much like how our 
          brain processes visual information. They are especially powerful for tasks 
          like recognizing patterns, textures, and shapes in photos.
        </p>
      </section>

      {/* How it Works */}
      <section className="bg-green-50 p-8 md:p-12 rounded-2xl shadow-md flex flex-col md:flex-row gap-8 items-center animate-fadeIn delay-200">
        <img
          src="/assets/cnn-diagram.jpg"
          alt="CNN layers diagram"
          className="w-full md:w-1/2 rounded-2xl shadow-lg transform hover:scale-105 transition duration-500"
        />
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-green-700 mb-4">How Does It Work?</h2>
          <ul className="list-disc pl-6 text-lg text-gray-700 leading-relaxed">
            <li><span className="font-semibold">Convolution Layers</span> – act like filters, scanning the image for features like edges, curves, and spots.</li>
            <li><span className="font-semibold">Pooling Layers</span> – reduce image size while keeping important details, making the network focus on key features.</li>
            <li><span className="font-semibold">Fully Connected Layers</span> – combine all learned features to make the final prediction.</li>
          </ul>
        </div>
      </section>

      {/* Why it's good for this project */}
      <section className="bg-green-50 p-8 md:p-12 rounded-2xl shadow-md flex flex-col md:flex-row gap-8 items-center animate-fadeIn delay-400">
        {/* Illustration */}
        <img
          src="/assets/leaf-ai.jpeg"
          alt="AI analyzing moringa leaf"
          className="w-full md:w-1/2 rounded-2xl shadow-lg transform hover:scale-105 transition duration-500"
        />
        
        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Why CNNs Are Perfect for This Project
          </h2>
          <ul className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="text-2xl">🔍</span>
              <span><strong>Spotting Tiny Details</strong> – Picks up even the smallest signs of disease like spots, patches, and color changes on leaves.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <span><strong>Adapts to Real-Life Photos</strong> – Works well with leaves clicked in different lighting, angles, or backgrounds.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">⚡</span>
              <span><strong>Fast and Efficient</strong> – After training, can instantly classify a new leaf photo in seconds.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Intro to Results */}
      <section className="p-6 md:p-8 animate-fadeIn delay-500">
        <h2 className="text-3xl font-bold text-green-700 mb-4">
          How Well Our Model Learned
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-4xl">
          Below are the results from our trained AI model, developed using the{" "}
          <span className="italic">
            “Moringa Tree Leaves Dataset for Botanical and Agricultural Analysis”
          </span>{" "}
          by <strong>Zilan, MD Abul Hasnat; Biswas, Niloy; Mojumdar, Mayen Uddin (2024)</strong>, 
          Mendeley Data, V1, doi:{" "}
          <a
            href="https://doi.org/10.17632/zc4vdgph9b.1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-700 underline hover:text-green-900"
          >
            10.17632/zc4vdgph9b.1
          </a>.
          These results show how accurately the model can tell apart healthy and diseased moringa leaves.
        </p>
      </section>

      {/* Model Performance */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fadeIn delay-600">
        {/* Confusion Matrix */}
        <div className="bg-green-50 p-6 rounded-2xl shadow-md text-center">
          <img
            src="/assets/confusion-matrix.jpg"
            alt="Confusion Matrix"
            className="rounded-2xl shadow-lg transform hover:scale-105 transition duration-500 mx-auto"
          />
          <p className="mt-4 text-gray-700 text-base">
            Confusion Matrix – Shows correct vs. incorrect predictions for Healthy and Unhealthy leaves.
          </p>
        </div>

        {/* Metrics Bar Chart */}
        <div className="bg-green-50 p-6 rounded-2xl shadow-md text-center">
          <img
            src="/assets/metrics-bar.jpg"
            alt="Metrics Bar Chart"
            className="rounded-2xl shadow-lg transform hover:scale-105 transition duration-500 mx-auto"
          />
          <p className="mt-4 text-gray-700 text-base">
            Metrics – Accuracy, Precision, Recall, and F1-score comparison.
          </p>
        </div>

        {/* Classification Report */}
        <div className="bg-green-50 p-6 rounded-2xl shadow-md text-center">
          <img
            src="/assets/classification-report.jpg"
            alt="Classification Report Heatmap"
            className="rounded-2xl shadow-lg transform hover:scale-105 transition duration-500 mx-auto"
          />
          <p className="mt-4 text-gray-700 text-base">
            Classification Report – Precision, Recall, and F1-score per class.
          </p>
        </div>
      </section>

    </div>
  );
}
