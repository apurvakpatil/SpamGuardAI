import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { ShieldAlert, Lock, AlertTriangle, Ban, Link2, Info } from 'lucide-react';

export function AwarenessTab() {
  const cards = [
    {
      title: "Phishing Scams",
      description: "Fraudsters send links that look like legitimate bank or service websites to steal your login credentials.",
      example: "Your account is locked. Click here to verify your identity: http://secure-bank-login.com",
      prevention: "Never click on suspicious links. Always type the official website address directly into your browser.",
      icon: <ShieldAlert className="h-8 w-8 text-spam" />
    },
    {
      title: "OTP Fraud",
      description: "Scammers may call pretending to be from your bank and ask for an OTP to 'unblock' your card.",
      example: "We noticed suspicious activity on your card. Please share the OTP sent to your mobile to block the transaction.",
      prevention: "Banks will NEVER ask for your OTP or PIN over a phone call or message.",
      icon: <Lock className="h-8 w-8 text-yellow-500" />
    },
    {
      title: "Lottery Scams",
      description: "Messages claiming you've won a huge lottery and asking for a 'processing fee' to release the funds.",
      example: "Congratulations! Your mobile number won $1,000,000. Pay $50 processing fee to claim.",
      prevention: "If you didn't enter a lottery, you didn't win one. Never pay money upfront to receive a prize.",
      icon: <AlertTriangle className="h-8 w-8 text-orange-500" />
    },
    {
      title: "Job Fraud",
      description: "Offers for high-paying part-time jobs that require you to pay an initial deposit or 'training fee'.",
      example: "Work from home and earn $500/day! Just pay $20 registration fee to get started.",
      prevention: "Legitimate employers will never ask you to pay them for a job opportunity.",
      icon: <Ban className="h-8 w-8 text-purple-500" />
    },
    {
      title: "Fake Links & Malicious Apps",
      description: "Messages containing links that auto-download malware onto your device to steal personal data.",
      example: "Your electricity bill is overdue. Power will be cut at 9PM. Download this app to pay now.",
      prevention: "Only download applications from official stores (Google Play Store or Apple App Store).",
      icon: <Link2 className="h-8 w-8 text-blue-500" />
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-3xl font-bold tracking-tight text-text-main">Stay Informed, Stay Safe</h2>
        <p className="text-text-muted">
          Understanding how modern scams work is your first line of defense. Browse common fraud types below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <Card key={idx} className="hover:border-primary-500/50 transition-colors group h-full flex flex-col">
            <CardHeader className="pb-4">
              <div className="p-3 bg-base-900 rounded-lg w-fit group-hover:scale-110 transition-transform mb-4">
                {card.icon}
              </div>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription className="mt-2">{card.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-4 pt-0">
              <div className="bg-spam/10 border border-spam/20 rounded p-3">
                <p className="text-xs font-semibold text-spam mb-1 uppercase tracking-wider">Example Message</p>
                <p className="text-sm text-text-main italic">"{card.example}"</p>
              </div>
              <div className="bg-safe/10 border border-safe/20 rounded p-3">
                <p className="text-xs font-semibold text-safe mb-1 uppercase tracking-wider">How to Prevent</p>
                <p className="text-sm text-text-main">{card.prevention}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-base-800 border border-base-700 shadow-sm rounded-xl">
        <CardContent className="p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="bg-primary-500/10 border border-primary-500/20 p-4 rounded-full flex-shrink-0">
            <Info className="h-8 w-8 text-primary-500" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-text-main mb-2">Did You Know?</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              Cybercriminals send over 3.4 billion phishing emails daily. AI-powered tools like SpamGuard are designed to detect complex patterns, but human awareness is critical. Always pause and think before taking action on an urgent-sounding message.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
