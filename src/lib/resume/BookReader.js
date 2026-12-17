"use client";

import { useState, useEffect } from "react";

// You likely have a utility function to fetch data.
// I'll assume you have something like 'fetchGraphQL' in your lib.
import { fetchGraphQL } from "@/lib/api";

const BOOK_QUERY = `
  query GetBookChapters {
    allBook(where: { orderby: { field: DATE, order: ASC } }) {
      nodes {
        bookreadersection {
          chapterNumber
          chapterTitle
          chapterContent
          chapterImage {
            node {
              sourceUrl
            }
          }
          chapterLink {
            url
            title
          }
        }
      }
    }
  }
`;

export default function BookReader() {
  const [chapters, setChapters] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBook() {
      try {
        const data = await fetchGraphQL(BOOK_QUERY);
        // Flatten the nested structure from your specific GraphQL response
        const formattedChapters = data.allBook.nodes.map(
          (node) => node.bookreadersection,
        );
        setChapters(formattedChapters);
      } catch (error) {
        console.error("Error loading book chapters:", error);
      } finally {
        setLoading(false);
      }
    }
    loadBook();
  }, []);

  if (loading) {
    return (
      <div className="bg-[#0b1329] border border-[#1e293b] h-[400px] flex items-center justify-center rounded-2xl">
        <div className="animate-pulse text-ip-primary font-mono">
          Loading Chapters...
        </div>
      </div>
    );
  }

  if (chapters.length === 0) {
    return (
      <div className="bg-[#0b1329] border border-[#1e293b] h-[400px] flex items-center justify-center rounded-2xl text-gray-500">
        No chapters found.
      </div>
    );
  }

  const page = chapters[currentPage];

  return (
    <div className="bg-[#0b1329] border border-[#1e293b] p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      {/* Glow background accent */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-ip-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Book Header / Status */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#1e293b]">
        <span className="text-xs font-bold text-gray-400! uppercase tracking-widest bg-ip-primary/10 px-3 py-1 rounded-full">
          Live Book Preview
        </span>
        <span className="text-sm text-gray-400! font-mono">
          {currentPage + 1} / {chapters.length}
        </span>
      </div>

      {/* Page Content Area */}
      <div className="min-h-[300px] flex flex-col transition-all duration-500 ease-in-out">
        {/* Chapter Image if it exists */}
        {page.chapterImage?.node?.sourceUrl && (
          <div className="mb-6 rounded-lg overflow-hidden border border-[#1e293b]">
            <img
              src={page.chapterImage.node.sourceUrl}
              alt={page.chapterTitle}
              className="w-full h-48 object-cover"
            />
          </div>
        )}

        <div className="space-y-4">
          <span className="text-xs font-mono text-gray-400! block">
            CHAPTER {page.chapterNumber}
          </span>
          <h4 className="text-xl md:text-2xl !text-white font-bold">
            {page.chapterTitle}
          </h4>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            {page.chapterContent}
          </p>
        </div>

        {/* Chapter Link (e.g., GitHub Link) */}
        {page.chapterLink?.url && (
          <div className="mt-6">
            <a
              href={page.chapterLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-ip-primary hover:underline underline-offset-4"
            >
              View Source: {page.chapterLink.title} →
            </a>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#1e293b]">
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 0}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            currentPage === 0
              ? "opacity-30 cursor-not-allowed bg-gray-800 text-gray-500"
              : "bg-[#1e293b] text-white hover:bg-ip-primary hover:text-black"
          }`}
        >
          ← Previous
        </button>

        <div className="flex gap-2">
          {chapters.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentPage === index ? "bg-ip-primary w-6" : "bg-gray-700"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === chapters.length - 1}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            currentPage === chapters.length - 1
              ? "opacity-30 cursor-not-allowed bg-gray-800 text-gray-500"
              : "bg-[#1e293b] text-white hover:bg-ip-primary hover:text-black"
          }`}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
