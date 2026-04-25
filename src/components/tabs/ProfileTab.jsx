import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { User, Mail, ShieldAlert, ShieldCheck, History, Bookmark } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function ProfileTab({ history }) {
  const { user } = useAuth();
  
  const totalChecked = history.length;
  const totalSpam = history.filter(item => item.isSpam).length;
  const totalSafe = totalChecked - totalSpam;
  const savedMessages = history.filter(item => item.saved);

  // Calculate percentage safely
  const spamPercentage = totalChecked > 0 ? Math.round((totalSpam / totalChecked) * 100) : 0;
  const safePercentage = totalChecked > 0 ? 100 - spamPercentage : 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* User Profile Card */}
        <Card className="md:col-span-1">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
            <div className="h-32 w-32 rounded-full bg-primary-500/20 flex items-center justify-center border-4 border-base-900 shadow-xl relative overflow-hidden">
              <User className="h-16 w-16 text-primary-500 relative z-10" />
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-transparent"></div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-main">{user?.name || 'Guest User'}</h2>
              <p className="text-sm text-text-muted flex items-center justify-center mt-2 bg-base-900 py-1 px-3 rounded-full border border-base-700">
                <Mail className="h-4 w-4 mr-2 text-primary-500" /> {user?.email || 'Not logged in'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Grid */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <Card className="col-span-2 sm:col-span-1 bg-gradient-to-br from-base-800 to-base-900">
            <CardContent className="p-6 flex flex-col h-full justify-center space-y-2">
              <div className="flex items-center space-x-2 text-text-muted mb-2">
                <History className="h-5 w-5 text-primary-500" />
                <span className="font-medium">Total Checked</span>
              </div>
              <p className="text-5xl font-bold text-text-main">{totalChecked}</p>
              <p className="text-xs text-text-muted mt-2">All-time messages analyzed</p>
            </CardContent>
          </Card>

          <Card className="col-span-2 sm:col-span-1 border-spam/20 bg-spam/5 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <ShieldAlert className="w-32 h-32 text-spam" />
            </div>
            <CardContent className="p-6 flex flex-col h-full justify-center space-y-2 relative z-10">
              <div className="flex items-center space-x-2 text-spam mb-2">
                <ShieldAlert className="h-5 w-5" />
                <span className="font-medium">Spam Detected</span>
              </div>
              <p className="text-5xl font-bold text-spam">{totalSpam}</p>
              <div className="flex items-center mt-2">
                <div className="h-1.5 w-full bg-spam/20 rounded-full overflow-hidden mr-3">
                  <div className="h-full bg-spam rounded-full" style={{ width: `${spamPercentage}%` }}></div>
                </div>
                <span className="text-xs font-bold text-spam">{spamPercentage}%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-2 border-safe/20 bg-safe/5">
            <CardContent className="p-6 flex items-center justify-between">
               <div className="space-y-1">
                 <div className="flex items-center space-x-2 text-safe mb-1">
                   <ShieldCheck className="h-5 w-5" />
                   <span className="font-medium">Safe Messages</span>
                 </div>
                 <p className="text-3xl font-bold text-safe">{totalSafe}</p>
               </div>
               <div className="text-right">
                 <p className="text-sm font-medium text-text-muted">Safety Rate</p>
                 <p className="text-2xl font-bold text-text-main">{safePercentage}%</p>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Saved Messages Section */}
      <Card>
        <CardHeader className="border-b border-base-700">
          <CardTitle className="flex items-center space-x-2">
            <Bookmark className="h-5 w-5 text-primary-500" />
            <span>Saved Messages ({savedMessages.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {savedMessages.length === 0 ? (
            <div className="p-8 text-center text-text-muted">
              <Bookmark className="h-12 w-12 mx-auto opacity-20 mb-3" />
              <p>You haven't saved any messages yet.</p>
              <p className="text-sm mt-1">Bookmark messages in the History tab to see them here.</p>
            </div>
          ) : (
            <div className="divide-y divide-base-700">
              {savedMessages.map((item) => (
                <div key={item.id} className="p-6 hover:bg-base-900/30 transition-colors flex flex-col sm:flex-row gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {item.isSpam ? (
                      <div className="h-10 w-10 rounded-full bg-spam/10 flex items-center justify-center border border-spam/20">
                        <ShieldAlert className="h-5 w-5 text-spam" />
                      </div>
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-safe/10 flex items-center justify-center border border-safe/20">
                        <ShieldCheck className="h-5 w-5 text-safe" />
                      </div>
                    )}
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.isSpam ? 'bg-spam/20 text-spam' : 'bg-safe/20 text-safe'}`}>
                        {item.isSpam ? 'Spam' : 'Safe'} • {item.confidence}%
                      </span>
                      <span className="text-xs text-text-muted">
                        {new Date(item.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-text-main leading-relaxed bg-base-900 p-3 rounded-md border border-base-700">
                      "{item.message}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
