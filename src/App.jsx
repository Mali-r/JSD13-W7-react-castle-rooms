import { useState } from "react";
import Castle from "./components/01_Castle";

export default function App() {

  // daclare a state variable to hold the current room
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 text-white pb-80 py-10 gap-y-4">
      <Castle />
    </div>
  );
}
