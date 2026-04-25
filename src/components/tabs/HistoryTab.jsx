import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getHistory } from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { 
  History, Trash2, Bookmark, Download, Search, ShieldAlert, ShieldCheck 
} from 'lucide-react';

export function HistoryTab({ history, setHistory }) {
  const [filter, setFilter] = useState('all'); // all, spam, safe
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth() || {};

  useEffect(() => {
    const fetchHistory = async () => {
      const getUserId = () => {
        if (user?.email) return user.email;
        if (user?.username) return user.username;
        if (user?.token) return user.token;
        return localStorage.getItem('guest_user_id') || 'anonymous';
      };
      
      try {
        const userId = getUserId();
        const data = await getHistory(userId);
        if (data && data.length > 0) {
          const mapped = data.map(item => ({
            id: item.id,
            message: item.message,
            isSpam: item.result === 'Spam',
            confidence: item.confidence * 100,
            date: item.created_at,
            saved: false
          }));
          setHistory(mapped);
        }
      } catch (err) {
        console.error("Failed to load history", err);
      }
    };
    fetchHistory();
  }, [user, setHistory]);

  const filteredHistory = history.filter(item => {
    const matchesFilter = filter === 'all' ? true : filter === 'spam' ? item.isSpam : !item.isSpam;
    const matchesSearch = item.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const toggleSave = (id) => {
    setHistory(history.map(item => 
      item.id === id ? { ...item, saved: !item.saved } : item
    ));
  };

  const deleteItem = (id) => {
    setHistory(history.filter(item => item.id !== id));
  };

  const exportToCSV = () => {
    if (history.length === 0) return;
    
    const headers = ['ID', 'Date', 'Message', 'Result', 'Confidence Score', 'Saved'];
    const csvContent = [
      headers.join(','),
      ...history.map(item => {
        return [
          item.id,
          new Date(item.date).toISOString(),
          `"${item.message.replace(/"/g, '""')}"`, // escape quotes
          item.isSpam ? 'Spam' : 'Safe',
          `${item.confidence}%`,
          item.saved ? 'Yes' : 'No'
        ].join(',');
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `spam_history_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="min-h-[600px] border-base-700">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-base-700 pb-4">
          <div className="flex items-center space-x-2">
            <History className="h-6 w-6 text-primary-500" />
            <CardTitle className="text-xl">Scan History</CardTitle>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-48">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-text-muted" />
              <Input 
                placeholder="Search..." 
                className="pl-9 h-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Filter */}
            <div className="flex bg-base-900 rounded-lg p-1 border border-base-700">
              <button 
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${filter === 'all' ? 'bg-base-700 text-text-main shadow-sm' : 'text-text-muted hover:text-text-main'}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button 
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${filter === 'spam' ? 'bg-spam/20 text-spam' : 'text-text-muted hover:text-text-main'}`}
                onClick={() => setFilter('spam')}
              >
                Spam
              </button>
              <button 
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${filter === 'safe' ? 'bg-safe/20 text-safe' : 'text-text-muted hover:text-text-main'}`}
                onClick={() => setFilter('safe')}
              >
                Safe
              </button>
            </div>
            
            {/* Export */}
            <Button variant="secondary" size="sm" onClick={exportToCSV} disabled={history.length === 0}>
              <Download className="h-4 w-4 mr-2" /> Export CSV
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          {filteredHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-text-muted">
              <History className="h-12 w-12 mb-4 opacity-20" />
              <p>No history records found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-base-900 text-text-muted border-b border-base-700">
                  <tr>
                    <th className="px-6 py-4 font-medium">Result</th>
                    <th className="px-6 py-4 font-medium w-1/2">Message Preview</th>
                    <th className="px-6 py-4 font-medium">Date & Time</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-base-700">
                  {filteredHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-base-900/50 transition-colors group">
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${item.isSpam ? 'bg-spam/10 text-spam border-spam/20' : 'bg-safe/10 text-safe border-safe/20'}`}>
                          {item.isSpam ? <ShieldAlert className="h-3 w-3 mr-1" /> : <ShieldCheck className="h-3 w-3 mr-1" />}
                          {item.isSpam ? 'Spam' : 'Safe'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-text-main line-clamp-2" title={item.message}>
                          {item.message}
                        </div>
                        <div className="text-xs text-text-muted mt-1">Score: {item.confidence.toFixed(1)}%</div>
                      </td>
                      <td className="px-6 py-4 text-text-muted whitespace-nowrap">
                        <div>{new Date(item.date).toLocaleDateString()}</div>
                        <div className="text-xs">{new Date(item.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button 
                            onClick={() => toggleSave(item.id)}
                            className={`p-2 rounded-md hover:bg-base-700 transition-colors ${item.saved ? 'text-primary-500' : 'text-text-muted'}`}
                            title={item.saved ? "Unsave" : "Save"}
                          >
                            <Bookmark className="h-4 w-4" fill={item.saved ? "currentColor" : "none"} />
                          </button>
                          <button 
                            onClick={() => deleteItem(item.id)}
                            className="p-2 rounded-md hover:bg-base-700 text-text-muted hover:text-spam transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
