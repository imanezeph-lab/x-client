'use client';

import SearchBar from '@/components/layout/SearchBar';

export default function SearchPage() {
  return (
    <div className="p-4">
      <div className="lg:hidden mb-4">
        <SearchBar />
      </div>
      <p className="text-gray-500 dark:text-gray-400 text-center mt-8">Search for people, topics, or tweets</p>
    </div>
  );
}
