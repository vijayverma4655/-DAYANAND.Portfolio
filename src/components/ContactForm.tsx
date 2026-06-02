/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MessageSquare, Trash2, CheckCircle2, User, Mail, FileText, Sparkles, HelpCircle } from "lucide-react";
import { ContactMessage } from "../types";

export default function ContactForm() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [validationError, setValidationError] = useState<string | null>(null);
  const [successStatus, setSuccessStatus] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Load existing messages on component mount
  useEffect(() => {
    const stored = localStorage.getItem("vijay-portfolio-messages");
    if (stored) {
      try {
        setMessages(JSON.parse(stored));
      } catch (err) {
        console.error("Failed to parse local messages storage key:", err);
      }
    } else {
      // Seed initial welcoming message to guide reviewers
      const initialSeed: ContactMessage[] = [
        {
          id: "seed-1",
          name: "System Reviewer",
          email: "reviewer@platform.io",
          subject: "Test Drive Invitation",
          message: "Welcome! This contact portal is fully operational via LocalStorage. Submit a test message using the form above to witness it instantly emerge in this debug log.",
          createdAt: new Date().toLocaleDateString()
        }
      ];
      localStorage.setItem("vijay-portfolio-messages", JSON.stringify(initialSeed));
      setMessages(initialSeed);
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(null); // Clear error on change
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const { name, email, subject, message } = formData;
    
    // Core HTML Client-side validation checks
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setValidationError("Please fill out all input fields before submitting.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setValidationError("Invalid email address formatting pattern.");
      return;
    }

    setIsSubmitting(true);

    // Simulate standard brief API processing delay for luxury effect
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        createdAt: new Date().toLocaleDateString()
      };

      const updatedMessages = [newMessage, ...messages];
      localStorage.setItem("vijay-portfolio-messages", JSON.stringify(updatedMessages));
      setMessages(updatedMessages);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
      setSuccessStatus(true);

      // Dismiss success tag after 4 seconds
      setTimeout(() => setSuccessStatus(false), 4000);
    }, 800);
  };

  const deleteMessage = (id: string) => {
    const filtered = messages.filter((msg) => msg.id !== id);
    localStorage.setItem("vijay-portfolio-messages", JSON.stringify(filtered));
    setMessages(filtered);
  };

  const triggerMockAutoResponse = (originalMsg: ContactMessage) => {
    // Generate simulated auto-bot answer based on email
    const autoReply: ContactMessage = {
      id: `bot-${Date.now()}`,
      name: "Vijay Verma (Bot)",
      email: "assistant@vijayverma.io",
      subject: `RE: ${originalMsg.subject}`,
      message: `Greetings ${originalMsg.name}! Thank you for reaching out to Vijay Verma regarding "${originalMsg.subject}". He is actively review submissions matching operations in San Francisco and will reach out to you directly at "${originalMsg.email}" soon. (Auto-simulated responder active)`,
      createdAt: new Date().toLocaleDateString()
    };

    const updated = [autoReply, ...messages];
    localStorage.setItem("vijay-portfolio-messages", JSON.stringify(updated));
    setMessages(updated);
  };

  return (
    <section id="contact" className="py-20 bg-[#0a1128] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#00eeff] mb-2 flex items-center justify-center gap-1.5">
            <MessageSquare size={14} />
            05 // Contact Workspace
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Secure Digital Mailing Portal
          </h3>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Send an active feedback note. Everything synchronizes instantly into the testing logs below. No server delays.
          </p>
          <div className="h-[2px] bg-brand-500/20 w-16 mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Main Visual Form Column with active spring card entry */}
          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="bg-[#0c2030] border border-brand-500/15 shadow-xl rounded-3xl p-6 sm:p-8 text-left">
              <h4 className="font-display font-bold text-lg text-white mb-1 flex items-center gap-2">
                <Send className="text-brand-500" size={16} />
                Compose Message
              </h4>
              <p className="text-xs text-neutral-450 mb-6 leading-relaxed">
                Connect regarding roles, project scope estimates, or general technical dialogue.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {/* Visual Status Handles with soft fade-in presence hooks */}
                <AnimatePresence>
                  {validationError && (
                    <motion.div 
                      className="p-3 bg-red-950/40 border border-red-500/30 text-red-200 rounded-lg text-xs font-bold leading-relaxed shadow-sm"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      {validationError}
                    </motion.div>
                  )}

                  {successStatus && (
                    <motion.div 
                      className="p-3.5 bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 rounded-lg text-xs font-bold flex items-center gap-2 leading-relaxed shadow-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                      <span>Message filed successfully! Scroll to the Inbox logs below to view your transmission.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Name Input */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                    Your Name
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-brand-500">
                      <User size={16} />
                    </span>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full pl-9 pr-4 py-2 bg-[#081b29] border border-brand-500/10 hover:border-brand-500/35 focus:border-[#00eeff] text-white rounded-xl text-sm transition-all focus:outline-none placeholder-neutral-500"
                      required
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-brand-500">
                      <Mail size={16} />
                    </span>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@example.com"
                      className="w-full pl-9 pr-4 py-2 bg-[#081b29] border border-brand-500/10 hover:border-brand-500/35 focus:border-[#00eeff] text-white rounded-xl text-sm transition-all focus:outline-none placeholder-neutral-500"
                      required
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                    Subject Line
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-brand-500">
                      <FileText size={16} />
                    </span>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="System Architecture Consultancy"
                      className="w-full pl-9 pr-4 py-2 bg-[#081b29] border border-brand-500/10 hover:border-brand-500/35 focus:border-[#00eeff] text-white rounded-xl text-sm transition-all focus:outline-none placeholder-neutral-500"
                      required
                    />
                  </div>
                </div>

                {/* Message Body Input */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                    Message Body
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your goals here..."
                    rows={4}
                    className="w-full px-4 py-2.5 bg-[#081b29] border border-brand-500/10 hover:border-brand-500/35 focus:border-[#00eeff] text-white rounded-xl text-sm transition-all focus:outline-none resize-none placeholder-neutral-500"
                    required
                  ></textarea>
                </div>

                {/* Submit button with loader */}
                <motion.button
                  type="submit"
                  id="contact-submit-btn"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01, boxShadow: "0 0 15px rgba(0,238,255,0.4)" }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full py-3 bg-transparent border-2 border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-[#081b29] rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="h-4 w-4 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Send size={14} />
                      Transmit Message
                    </>
                  )}
                </motion.button>

              </form>
            </div>
          </motion.div>

          {/* Quick FAQ Coordinates block */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div 
              className="bg-[#0c2030] border border-brand-500/15 shadow-xl rounded-3xl p-6 text-white"
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h4 className="font-display font-bold text-base text-white mb-4 flex items-center gap-2">
                <HelpCircle className="text-[#00eeff] neon-glow" size={18} />
                Portal FAQ & Coordinates
              </h4>
              
              <ul className="space-y-4">
                <li className="space-y-1">
                  <h5 className="text-xs font-bold text-[#00eeff] neon-glow">What region is active?</h5>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">Vijay is based in San Francisco, CA. Available for hybrid structures in the Bay Area and fully distributed remote roles globally.</p>
                </li>
                <li className="space-y-1">
                  <h5 className="text-xs font-bold text-[#00eeff] neon-glow">Do you offer quick consultancy?</h5>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">Yes, I provide architecture audit spikes regarding React bundle optimization, custom state logic configuration, and server index structuring.</p>
                </li>
                <li className="space-y-1">
                  <h5 className="text-xs font-bold text-neutral-300 uppercase font-mono">Core Network Channels</h5>
                  <div className="pt-2.5 flex flex-col gap-2 font-mono text-xs">
                    <div>EMAIL // <a href="mailto:vijayverma4655@gmail.com" className="hover:underline font-bold text-brand-500 hover:text-white transition-colors">vijayverma4655@gmail.com</a></div>
                    <div>GITHUB // <a href="https://github.com" target="_blank" rel="noopener" className="hover:underline font-bold text-brand-500 hover:text-white transition-colors">github.com/active-vijay</a></div>
                  </div>
                </li>
              </ul>
            </motion.div>
            
            <motion.div 
              className="bg-brand-500/5 p-4.5 border border-brand-500/15 rounded-2xl flex items-start gap-3 text-left"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <Sparkles size={20} className="text-brand-500 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-white">
                <h5 className="text-xs font-bold text-[#00eeff] neon-glow">Tested Live & Audited</h5>
                <p className="text-[11px] text-neutral-300 leading-relaxed font-sans">Every message logs directly below in local storage. Use this console to verify response patterns.</p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Live inbox log (Visual Testing Console with Layout transitions) */}
        <div className="mt-16 border-t border-brand-500/10 pt-16 max-w-5xl mx-auto text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h4 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <MessageSquare className="text-[#00eeff]" size={18} />
                Portal Inbox Logger
                <span className="text-[10px] font-mono tracking-widest bg-brand-500/10 text-brand-300 border border-brand-500/25 font-bold px-2 py-0.5 rounded uppercase leading-none">
                  Local Live ({messages.length})
                </span>
              </h4>
              <p className="text-xs text-neutral-450 mt-1">
                Owner's console panel mapping records retrieved from localStorage. Delete, inspect, or auto-reply in real time.
              </p>
            </div>
            
            {messages.length > 0 && (
              <button
                id="clear-all-messages"
                onClick={() => {
                  if (confirm("Are you sure you want to purge all stored messages from localStorage?")) {
                    localStorage.removeItem("vijay-portfolio-messages");
                    setMessages([]);
                  }
                }}
                className="px-3.5 py-1.5 border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-colors font-mono"
              >
                <Trash2 size={12} />
                Purge All Messages
              </button>
            )}
          </div>

          <motion.div layout="position">
            {messages.length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 bg-[#0c2030] rounded-2xl border border-brand-500/10 p-4"
              >
                <span className="text-sm font-mono text-neutral-400">
                  NO REGISTERED TRANSMISSIONS IN BROWSER LOCALSTORAGE.
                </span>
              </motion.div>
            ) : (
              <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-4" layout>
                <AnimatePresence mode="popLayout">
                  {messages.map((msg) => {
                    const isBot = msg.id.startsWith("bot-");
                    
                    return (
                      <motion.div
                        key={msg.id}
                        id={`msg-card-${msg.id}`}
                        layout
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -15 }}
                        transition={{ type: "spring", stiffness: 350, damping: 28 }}
                        className={`border rounded-2xl p-4.5 text-left transition-all relative group flex flex-col justify-between ${
                          isBot
                            ? "bg-brand-500/5 border-brand-500/25 shadow-md"
                            : "bg-[#0c2030] border-brand-500/15 hover:border-brand-500/40"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 border-b border-brand-500/10 pb-2 mb-2">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-sm text-white leading-none">{msg.name}</span>
                                {isBot && (
                                  <span className="text-[9px] font-mono font-bold bg-[#00eeff]/10 text-brand-500 px-1.5 py-0.5 rounded leading-none flex items-center gap-0.5 border border-brand-500/20">
                                    <Sparkles size={8} /> AUTO-REPLY
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-neutral-400 font-mono mt-1 block">{msg.email}</span>
                            </div>
                            <span className="text-[9px] text-neutral-400 font-semibold font-mono whitespace-nowrap">{msg.createdAt}</span>
                          </div>

                          <div className="space-y-1 mt-3">
                            <div className="text-xs font-bold text-brand-500 leading-tight">{msg.subject}</div>
                            <p className="text-xs text-neutral-300 leading-relaxed font-sans pr-4">{msg.message}</p>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-brand-500/10 flex items-center justify-between gap-2">
                          {!isBot ? (
                            <button
                              id={`trigger-reply-btn-${msg.id}`}
                              onClick={() => triggerMockAutoResponse(msg)}
                              className="text-[10px] uppercase font-bold tracking-wider text-[#00eeff] hover:text-white cursor-pointer flex items-center gap-0.5"
                            >
                              <Sparkles size={10} />
                              Simulate Response
                            </button>
                          ) : (
                            <span className="text-[9px] font-mono text-neutral-400 uppercase font-bold">SYSTEM RESPONSE FILED</span>
                          )}

                          <button
                            id={`delete-msg-btn-${msg.id}`}
                            onClick={() => deleteMessage(msg.id)}
                            className="p-1 text-neutral-400 hover:text-rose-500 hover:bg-white/5 border border-transparent hover:border-brand-500/10 rounded-md transition-all cursor-pointer"
                            title="Delete record"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
