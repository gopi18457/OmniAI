import { useState,useEffect } from "react";
import "../styles/image.css";
import { saveImageHistory, getImageHistory } from "../utils/imageStorage";

function ImageAI() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState("");
  const [imageSize, setImageSize] = useState("1024x1024");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [imageHistory, setImageHistory] = useState(getImageHistory);

useEffect(() => {
  saveImageHistory(imageHistory);
}, [imageHistory]);




 
async function handleGenerate() {
  if (!prompt.trim()) {
    alert("Please enter an image description!");
    return;
  }

  if (isLoading) return;

  setIsLoading(true);
  setGeneratedImage("");

  try {
    const response = await fetch(
     `${import.meta.env.VITE_API_URL}/api/ai/image`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: prompt.trim()
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Image generation failed.");
    }

    const imageUrl = `data:${data.mimeType || "image/png"};base64,${data.image}`;

    setGeneratedImage(imageUrl);

    const newImage = {
      id: Date.now(),
      prompt: prompt.trim(),
      image: imageUrl,
      time: new Date().toLocaleString()
    };

    setImageHistory((prev) => [...prev, newImage]);

  } catch (error) {
    console.error("Image generation error:", error);
    alert(error.message || "Something went wrong!");

  } finally {
    setIsLoading(false);
  }
}



  function handleDownload() {
  if (!generatedImage) return;

  const link = document.createElement("a");
  link.href = generatedImage;
  link.download = "omni-ai-image.jpg";
  link.target = "_blank";
  link.click();
}

function handleClear() {
  setGeneratedImage("");
  setPrompt("");
}

  return (
    <div className="image-ai-page">
      <h1>Image AI Studio</h1>
      <p>Turn your imagination into images.</p>

      <div className="image-prompt-box">
       <textarea
  placeholder="Describe the image you want to create..."
  rows="4"
  value={prompt}
  onChange={(e) => setPrompt(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  }}
/>
<div className="prompt-suggestions">
  <p>Try these prompts:</p>

  {[
    "A futuristic city at night",
    "A beautiful anime character",
    "A cute cat in space",
    "A cinematic mountain landscape"
  ].map((suggestion, index) => (
    <button
      key={index}
      onClick={() => setPrompt(suggestion)}
    >
      {suggestion}
    </button>
  ))}
</div>



<div className="image-options">
  <label>Image Size</label>

  <select
    value={imageSize}
    onChange={(e) => setImageSize(e.target.value)}
  >
    <option value="1024x1024">Square (1:1)</option>
    <option value="1024x1536">Portrait (2:3)</option>
    <option value="1536x1024">Landscape (3:2)</option>
  </select>
</div>

<div className="image-options">
  <label>Image Aspect Ratio</label>

  <select
    value={aspectRatio}
    onChange={(e) => {
      const ratio = e.target.value;

      setAspectRatio(ratio);

      const sizes = {
        "1:1": "1024x1024",
        "16:9": "1536x1024",
        "9:16": "1024x1536",
        "4:3": "1536x1024"
      };

      setImageSize(sizes[ratio]);
    }}
  >
    <option value="1:1">Square (1:1)</option>
    <option value="16:9">Landscape (16:9)</option>
    <option value="9:16">Portrait (9:16)</option>
    <option value="4:3">Standard (4:3)</option>
  </select>
</div>

<div className="image-preview">
  {isLoading ? (
    <div className="image-loader">
      <div className="spinner"></div>
      <p>Creating your image...</p>
    </div>
  ) : generatedImage ? (
    <img src={generatedImage} alt="Generated preview" />
  ) : (
    <p>Your generated image will appear here</p>
  )}
</div>
{generatedImage && (
  <button className="download-btn" onClick={handleDownload}>
    Download Image
  </button>
)}

{generatedImage && (
  <button className="clear-btn" onClick={handleClear}>
    Clear Image
  </button>
)}
        <button onClick={handleGenerate} disabled={isLoading}>
  {isLoading ? "Generating..." : "Generate Image"}
</button>


<button
  className="clear-prompt-btn"
  onClick={() => setPrompt("")}
>
  Clear Prompt
</button>
      </div>
    </div>
  );
}

export default ImageAI;