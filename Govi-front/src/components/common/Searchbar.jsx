import React, { useEffect, useState } from "react";
import { BiSearchAlt } from "react-icons/bi";

const phrases = [
  "Search Fruits...",
  "Search Vegetables...",
  "Search Grains...",
  "Search Organic Products..."
];

const Searchbar = () => {
  const [placeholder, setPlaceholder] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) return;

    const currentPhrase = phrases[phraseIndex];
    const delay = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      const updated = isDeleting
        ? currentPhrase.substring(0, charIndex - 1)
        : currentPhrase.substring(0, charIndex + 1);

      setPlaceholder(updated);
      setCharIndex(isDeleting ? charIndex - 1 : charIndex + 1);

      if (!isDeleting && updated === currentPhrase) {
        setPause(true);
        setTimeout(() => setPause(false), 1200);
        setIsDeleting(true);
      }

      if (isDeleting && updated === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex, pause]);

  return (
    <div className="w-full">
      <form>
        <div className="flex items-center w-full px-3 py-2 rounded-full border border-gray-300 bg-white/70 backdrop-blur-md shadow-sm focus-within:ring-2 focus-within:ring-green-400 transition duration-300">
          <BiSearchAlt className="text-gray-600 text-lg" />
          <input
            type="text"
            placeholder={placeholder}
            className="flex-1 bg-transparent pl-2 text-sm placeholder-gray-500 focus:outline-none"
          />
        </div>
      </form>
    </div>
  );
};

export default Searchbar;
