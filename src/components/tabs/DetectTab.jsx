import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { checkMessage } from '../../services/api';
import { 
  ShieldAlert, ShieldCheck, Copy, Flag, Ban, CheckCircle2, 
  Lightbulb, Activity
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const SUSPICIOUS_WORDS = ['win', 'lottery', 'urgent', 'otp', 'password', 'prize', 'claim', 'free', 'click here', 'account suspended', 'verify'];

export function DetectTab({ onHistoryUpdate }) {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const saveToLocalStorage = (msg, res) => {
    const stateToSave = {
      message: msg || "",
      result: res ? (res.isSpam ? 'Spam' : 'Safe') : "",
      confidence: res ? res.confidence.toString() : ""
    };
    localStorage.setItem('detectTabState', JSON.stringify(stateToSave));
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('detectTabState');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.message) {
          setMessage(parsed.message);
        }
        if (parsed.result) {
          setResult({
            isSpam: parsed.result === 'Spam',
            confidence: Number(parsed.confidence) || 0,
            text: parsed.message
          });
        }
      }
    } catch (e) {
      console.error("Error restoring state", e);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      saveToLocalStorage(message, result);
    }, 500);
    return () => clearTimeout(timer);
  }, [message, result]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setMessage(text);
    } catch (err) {
      alert("Failed to read clipboard. Please allow clipboard permissions or paste manually.");
    }
  };

  const handleClear = () => {
    setMessage('');
    setResult(null);
    setError(null);
    localStorage.removeItem('detectTabState');
  };

  // Helper to highlight suspicious words in text
  const renderHighlightedMessage = (text) => {
    if (!text) return null;
    let parts = [text];
    
    SUSPICIOUS_WORDS.forEach(word => {
      const newParts = [];
      parts.forEach(part => {
        if (typeof part !== 'string') {
          newParts.push(part);
          return;
        }
        const regex = new RegExp(`(${word})`, 'gi');
        const split = part.split(regex);
        split.forEach((s, i) => {
          if (s.toLowerCase() === word.toLowerCase()) {
            newParts.push(<span key={`${word}-${i}`} className="bg-spam/20 text-spam font-semibold px-1 rounded">{s}</span>);
          } else if (s) {
            newParts.push(s);
          }
        });
      });
      parts = newParts;
    });
    
    return <p className="leading-relaxed whitespace-pre-wrap">{parts}</p>;
  };

  const getUserId = () => {
    if (user?.email) return user.email;
    if (user?.username) return user.username;
    if (user?.token) return user.token;
    
    let localId = localStorage.getItem('guest_user_id');
    if (!localId) {
      localId = 'guest_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('guest_user_id', localId);
    }
    return localId;
  };

  const handleCheck = async () => {
    if (!message.trim()) return;
    
    setIsChecking(true);
    setError(null);
    setResult(null);

    try {
      const userId = getUserId();
      const response = await checkMessage(message, userId);
      const isSpam = response.result === 'Spam';
      const confidenceScore = response.confidence * 100;
      
      const newResult = {
        isSpam,
        confidence: confidenceScore,
        text: message
      };
      
      setResult(newResult);
      saveToLocalStorage(message, newResult);
      
      // Save to mock history using localstorage or prop callback
      if (onHistoryUpdate) {
        onHistoryUpdate({
          id: Date.now(),
          message: message,
          isSpam: isSpam,
          confidence: confidenceScore,
          date: new Date().toISOString(),
          saved: false
        });
      }
      
    } catch (err) {
      setError("Failed to connect to the backend. Please ensure the ML model API is running.");
    } finally {
      setIsChecking(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result?.text || message);
    alert("Copied to clipboard!");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="border-primary-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center space-x-2">
            <ShieldAlert className="h-6 w-6 text-primary-500" />
            <span>Message Scanner</span>
          </CardTitle>
          <CardDescription>
            Paste any suspicious SMS, email, or message to check if it's safe using our AI model.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <textarea
            className="w-full h-40 bg-base-900 border border-base-700 rounded-lg p-4 text-text-main placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none transition-all"
            placeholder="Paste your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col text-sm text-text-muted space-y-1">
              <div className="flex items-center space-x-2">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                <span>Tip: Avoid clicking unknown links.</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldAlert className="h-4 w-4 text-spam" />
                <span>Never share your OTP or passwords.</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2">
              <Button 
                variant="secondary"
                onClick={handlePaste}
                className="w-full sm:w-auto"
              >
                Paste
              </Button>
              <Button 
                variant="secondary"
                onClick={handleClear}
                className="w-full sm:w-auto"
              >
                Clear
              </Button>
              <Button 
                onClick={handleCheck} 
                isLoading={isChecking}
                disabled={!message.trim()}
                className="w-full sm:w-auto px-8"
              >
                Check Message
              </Button>
            </div>
          </div>
          {error && <p className="text-spam text-sm font-medium">{error}</p>}
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <div className={`p-1 rounded-xl bg-gradient-to-r ${result.isSpam ? 'from-spam/50 to-red-900/20' : 'from-safe/50 to-green-900/20'} animate-in fade-in zoom-in duration-300`}>
          <Card className="bg-base-800 border-none shadow-none">
            <CardContent className="p-6 space-y-6">
              
              {/* Top Row: Result & Confidence */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center space-x-6">
                  <div className={`p-4 rounded-full ${result.isSpam ? 'bg-spam/20 text-spam' : 'bg-safe/20 text-safe'}`}>
                    {result.isSpam ? <ShieldAlert className="h-10 w-10" /> : <ShieldCheck className="h-10 w-10" />}
                  </div>
                  <div>
                    <h3 className={`text-3xl font-bold tracking-tight ${result.isSpam ? 'text-spam' : 'text-safe'}`}>
                      {result.isSpam ? 'Spam Detected!' : 'Looks Safe!'}
                    </h3>
                    <div className="flex items-center mt-2 space-x-2">
                      <Activity className="h-4 w-4 text-text-muted" />
                      <span className="text-sm text-text-muted">AI Confidence:</span>
                      <span className="text-text-main font-bold">{result.confidence.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full md:w-1/3">
                  <div className="flex justify-between text-xs text-text-muted mb-1">
                    <span>Safe</span>
                    <span>Spam</span>
                  </div>
                  <div className="h-3 w-full bg-base-900 rounded-full overflow-hidden border border-base-700">
                    <div 
                      className={`h-full ${result.isSpam ? 'bg-spam' : 'bg-safe'} transition-all duration-1000 ease-out`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Message Analysis Highlight */}
              {result.isSpam && (
                <div className="bg-base-900 rounded-lg p-4 border border-spam/20">
                  <h4 className="text-sm font-medium text-text-muted mb-2">Suspicious keywords highlighted:</h4>
                  <div className="text-text-main italic border-l-2 border-spam pl-3">
                    {renderHighlightedMessage(result.text)}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-base-700">
                <Button variant="secondary" size="sm" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-2" /> Copy Message
                </Button>
                {result.isSpam ? (
                  <>
                    <Button variant="danger" size="sm">
                      <Ban className="h-4 w-4 mr-2" /> Block Sender
                    </Button>
                    <Button variant="secondary" size="sm">
                      <Flag className="h-4 w-4 mr-2" /> Report Spam
                    </Button>
                  </>
                ) : (
                  <Button variant="success" size="sm">
                    <CheckCircle2 className="h-4 w-4 mr-2" /> Mark as Safe
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
