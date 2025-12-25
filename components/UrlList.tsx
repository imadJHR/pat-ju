'use client';

import { SitemapUrl } from '@/lib/types';
import { useState } from 'react';

interface UrlListProps {
  urls: SitemapUrl[];
}

export default function UrlList({ urls }: UrlListProps) {
  const [search, setSearch] = useState('');
  const [filteredUrls, setFilteredUrls] = useState<SitemapUrl[]>(urls);

  const handleSearch = (query: string) => {
    setSearch(query);
    if (!query.trim()) {
      setFilteredUrls(urls);
    } else {
      const filtered = urls.filter(url => 
        url.loc.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredUrls(filtered);
    }
  };

  const exportToCSV = () => {
    const headers = ['URL', 'Last Modified', 'Change Frequency', 'Priority'];
    const csvContent = [
      headers.join(','),
      ...filteredUrls.map(url => [
        `"${url.loc}"`,
        `"${url.lastmod || ''}"`,
        `"${url.changefreq || ''}"`,
        url.priority || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap-urls.csv';
    a.click();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">📋 URLs Found ({filteredUrls.length})</h3>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search URLs..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="p-2 border border-gray-300 rounded"
          />
          <button
            onClick={exportToCSV}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-3 text-left">URL</th>
              <th className="border border-gray-300 p-3 text-left">Last Modified</th>
              <th className="border border-gray-300 p-3 text-left">Change Freq</th>
              <th className="border border-gray-300 p-3 text-left">Priority</th>
            </tr>
          </thead>
          <tbody>
            {filteredUrls.slice(0, 100).map((url, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-3">
                  <a 
                    href={url.loc} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline truncate block max-w-xs"
                  >
                    {url.loc}
                  </a>
                </td>
                <td className="border border-gray-300 p-3">
                  {url.lastmod ? new Date(url.lastmod).toLocaleDateString() : '-'}
                </td>
                <td className="border border-gray-300 p-3">{url.changefreq || '-'}</td>
                <td className="border border-gray-300 p-3">{url.priority || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUrls.length > 100 && (
          <p className="text-gray-500 mt-2">Showing first 100 URLs out of {filteredUrls.length}</p>
        )}
      </div>
    </div>
  );
}