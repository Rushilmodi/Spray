import { useState } from "react";
import { ArrowRight } from "lucide-react"; // Icon library

export default function EmailInput() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email submitted: ${email}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-120 max-w-md mx-auto mt-5 border border-black rounded-full overflow-hidden"
    >
     
      <input
        type="email"
        placeholder="Enter email address..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-grow px-4 py-2 outline-none text-sm"
        required
      />

      <button
        type="submit"
        className="bg-black text-white cursor-pointer p-3 rounded-full hover:bg-gray-800 transition duration-300 flex items-center justify-center"
      >
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
