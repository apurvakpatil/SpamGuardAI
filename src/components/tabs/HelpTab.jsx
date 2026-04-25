import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Phone, ExternalLink, HelpCircle, ChevronDown, ShieldAlert } from 'lucide-react';

export function HelpTab() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "What should I do if I clicked a suspicious link?",
      a: "Immediately disconnect from the internet (turn on airplane mode). Do not enter any passwords. Run a full antivirus scan on your device. If you entered financial details, contact your bank immediately to block your cards."
    },
    {
      q: "How accurate is the SpamGuard AI?",
      a: "Our AI model is highly accurate and trained on thousands of real-world spam and legitimate messages. However, no system is 100% perfect. Always use your best judgment even if a message is marked as 'Safe'."
    },
    {
      q: "Can I report a number that sent me a spam SMS?",
      a: "Yes, you can report fraudulent numbers to your local telecom operator (e.g., forward SMS to 1909 in India) or register a complaint on the National Cyber Crime portal."
    },
    {
      q: "Is my checked message data stored?",
      a: "Your messages are processed for prediction and saved locally on your device's history for your reference. We do not store your private messages on our servers."
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      
      <div className="text-center space-y-4 mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-text-main">Help & Support</h2>
        <p className="text-text-muted">
          Access emergency contacts, report cybercrime, and read frequently asked questions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Emergency Contacts */}
        <Card className="border-spam/20 bg-spam/5">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-spam">
              <ShieldAlert className="h-5 w-5" />
              <span>Emergency Contacts</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-spam/20 p-3 rounded-full mt-1">
                <Phone className="h-6 w-6 text-spam" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-text-muted uppercase tracking-wider">Cyber Crime Helpline</h4>
                <p className="text-3xl font-bold text-text-main mt-1">1930</p>
                <p className="text-sm text-text-muted mt-1">Available 24/7 (India)</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-primary-500/20 p-3 rounded-full mt-1">
                <Phone className="h-6 w-6 text-primary-500" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-text-muted uppercase tracking-wider">Police Emergency</h4>
                <p className="text-3xl font-bold text-text-main mt-1">112</p>
                <p className="text-sm text-text-muted mt-1">National Emergency Number</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Links */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <ExternalLink className="h-5 w-5 text-primary-500" />
              <span>Report Cybercrime</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <a 
              href="https://cybercrime.gov.in" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-between p-4 rounded-lg bg-base-900 hover:bg-base-700 transition-colors border border-base-700 group"
            >
              <div>
                <h4 className="font-semibold text-text-main group-hover:text-primary-400 transition-colors">National Cyber Crime Portal</h4>
                <p className="text-sm text-text-muted mt-1">File a complaint officially</p>
              </div>
              <ExternalLink className="h-5 w-5 text-text-muted group-hover:text-primary-500" />
            </a>
            
            <a 
              href="https://sancharsaathi.gov.in/sfc/Home/sfc-complaint.jsp" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-between p-4 rounded-lg bg-base-900 hover:bg-base-700 transition-colors border border-base-700 group"
            >
              <div>
                <h4 className="font-semibold text-text-main group-hover:text-primary-400 transition-colors">Chakshu (Sanchar Saathi)</h4>
                <p className="text-sm text-text-muted mt-1">Report suspected fraud communication</p>
              </div>
              <ExternalLink className="h-5 w-5 text-text-muted group-hover:text-primary-500" />
            </a>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Accordion */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <HelpCircle className="h-5 w-5 text-primary-500" />
            <span>Frequently Asked Questions</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-base-700 rounded-lg overflow-hidden transition-all duration-200"
            >
              <button
                className="w-full flex items-center justify-between p-4 bg-base-900 hover:bg-base-700 text-left transition-colors"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
              >
                <span className="font-medium text-text-main">{faq.q}</span>
                <ChevronDown className={`h-5 w-5 text-text-muted transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
              >
                <div className="p-4 bg-base-800 text-sm text-text-muted border-t border-base-700">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
      
    </div>
  );
}
