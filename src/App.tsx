import { useEffect, useState } from "react";

type Datas = {
  quote: string;
  author: string;
};

export default function App() {
  const [quote, setQuote] = useState<string>("");
  const [author, setAuthor] = useState<string>("");

  useEffect(() => {
    async function getQuote() {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data: Datas = await res.json();
      setQuote(data.quote);
      setAuthor(data.author);
    }
    getQuote();
  }, []);

  async function fetchQuote() {
    const res = await fetch("https://dummyjson.com/quotes/random");
    const data: Datas = await res.json();
    setQuote(data.quote);
    setAuthor(data.author);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="text-center p-8 rounded bg-slate-800 shadow">
        <p className="text-xl mb-4">“{quote}”</p>
        <p className="text-sm italic mb-6">— {author}</p>
        <button
          onClick={fetchQuote}
          className="bg-indigo-600 px-4 py-2 rounded"
        >
          Ganti Quote
        </button>
      </div>
    </div>
  );
}

