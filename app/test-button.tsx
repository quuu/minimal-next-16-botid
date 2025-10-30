"use client";

export default function TestButton() {
  const handleClick = async () => {
    const response = await fetch("/api/test", {
      method: "POST",
    });
    const data = await response.json();
    console.log("Response from /api/test:", data);
  };

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      Test Bot ID
    </button>
  );
}
