import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/layout/Navbar';
import { DetectTab } from '../components/tabs/DetectTab';
import { HistoryTab } from '../components/tabs/HistoryTab';
import { AwarenessTab } from '../components/tabs/AwarenessTab';
import { HelpTab } from '../components/tabs/HelpTab';
import { ProfileTab } from '../components/tabs/ProfileTab';

export function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('detect');
  const [history, setHistory] = useState([]);

  const historyKey = user?.email ? `scanHistory_${user.email}` : 'scanHistory';

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem(historyKey);
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    } else {
      // Mock initial history for demonstration
      setHistory([
        {
          id: 1,
          message: "Congratulations! You've won a $1000 Walmart gift card. Click here to claim your prize now: http://bit.ly/walmart-winner",
          isSpam: true,
          confidence: 98.5,
          date: new Date(Date.now() - 86400000).toISOString(),
          saved: true,
        },
        {
          id: 2,
          message: "Hi Apurva, just wanted to remind you about our meeting tomorrow at 10 AM. See you then!",
          isSpam: false,
          confidence: 99.2,
          date: new Date(Date.now() - 172800000).toISOString(),
          saved: false,
        }
      ]);
    }
  }, [historyKey]);

  // Save history to localStorage when it changes
  useEffect(() => {
    localStorage.setItem(historyKey, JSON.stringify(history));
  }, [history, historyKey]);

  const handleHistoryUpdate = (newItem) => {
    setHistory(prev => [newItem, ...prev]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'detect':
        return <DetectTab onHistoryUpdate={handleHistoryUpdate} />;
      case 'history':
        return <HistoryTab history={history} setHistory={setHistory} />;
      case 'awareness':
        return <AwarenessTab />;
      case 'help':
        return <HelpTab />;
      case 'profile':
        return <ProfileTab history={history} />;
      default:
        return <DetectTab onHistoryUpdate={handleHistoryUpdate} />;
    }
  };

  return (
    <div className="min-h-screen bg-base-900 text-text-main flex flex-col transition-colors duration-300">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderTabContent()}
      </main>
    </div>
  );
}
