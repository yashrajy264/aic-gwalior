"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "../layout";
import { 
  fetchEvents, saveEvent, deleteEvent,
  fetchArticles, saveArticle, deleteArticle,
  fetchJoinRequests, updateJoinRequestStatus,
  fetchSubscribers
} from "@/lib/db";
import { Event, Article, JoinRequest, Subscriber, ArticleCategory } from "@/lib/types";
import { 
  LayoutDashboard, Calendar, BookOpen, Users, Mail, 
  Plus, Edit, Trash2, LogOut, Check, X, ExternalLink, RefreshCw, Sparkles 
} from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";

type Tab = "overview" | "events" | "articles" | "join-requests" | "subscribers";

export default function AdminDashboard() {
  const { logout, user } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  
  // Data States
  const [events, setEvents] = useState<Event[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  // Form States — Events
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [eventFormData, setEventFormData] = useState<Omit<Event, "id">>({
    title: "",
    type: "Launch Event",
    date: "",
    time: "",
    location: "",
    description: "",
    tags: [],
    status: "upcoming"
  });
  const [tagInput, setTagInput] = useState("");

  // Form States — Articles
  const [showArticleForm, setShowArticleForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [articleFormData, setArticleFormData] = useState<Omit<Article, "id">>({
    slug: "",
    category: "beginner",
    title: "",
    excerpt: "",
    readTime: 5,
    date: "",
    tags: [],
    accent: "card-accent-blue",
    iconName: "Brain",
    content: "",
    featured: false
  });
  const [articleTagInput, setArticleTagInput] = useState("");

  // Message helper (hoisted)
  function showMsg(text: string, type: "success" | "error") {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  }

  // Load data
  const loadData = async (showSuccessMsg = false) => {
    setLoading(true);
    try {
      const [evts, arts, reqs, subs] = await Promise.all([
        fetchEvents(),
        fetchArticles(),
        fetchJoinRequests(),
        fetchSubscribers()
      ]);
      setEvents(evts);
      setArticles(arts);
      setJoinRequests(reqs);
      setSubscribers(subs);
      if (showSuccessMsg) {
        showMsg("Data refreshed successfully", "success");
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error);
      showMsg("Failed to load backend data", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    async function init() {
      try {
        const [evts, arts, reqs, subs] = await Promise.all([
          fetchEvents(),
          fetchArticles(),
          fetchJoinRequests(),
          fetchSubscribers()
        ]);
        if (isMounted) {
          setEvents(evts);
          setArticles(arts);
          setJoinRequests(reqs);
          setSubscribers(subs);
        }
      } catch (error) {
        console.error(error);
        if (isMounted) showMsg("Failed to load initial data", "error");
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    init();
    return () => {
      isMounted = false;
    };
  }, []);

  // ═══════════════════════════════════════════════════════════
  // EVENT ACTIONS
  // ═══════════════════════════════════════════════════════════
  
  const handleOpenAddEvent = () => {
    setEditingEvent(null);
    setEventFormData({
      title: "",
      type: "Launch Event",
      date: "",
      time: "",
      location: "",
      description: "",
      tags: [],
      status: "upcoming"
    });
    setTagInput("");
    setShowEventForm(true);
  };

  const handleOpenEditEvent = (evt: Event) => {
    setEditingEvent(evt);
    setEventFormData({
      title: evt.title,
      type: evt.type,
      date: evt.date,
      time: evt.time,
      location: evt.location,
      description: evt.description,
      tags: evt.tags || [],
      status: evt.status
    });
    setTagInput((evt.tags || []).join(", "));
    setShowEventForm(true);
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const parsedTags = tagInput
        .split(",")
        .map(t => t.trim())
        .filter(t => t.length > 0);
      
      const toSave = {
        ...eventFormData,
        tags: parsedTags,
        id: editingEvent?.id
      };
      
      await saveEvent(toSave);
      showMsg(editingEvent ? "Event updated successfully" : "Event created successfully", "success");
      setShowEventForm(false);
      loadData();
    } catch (err) {
      console.error(err);
      showMsg("Failed to save event", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    setActionLoading(true);
    try {
      await deleteEvent(id);
      showMsg("Event deleted successfully", "success");
      loadData();
    } catch (err) {
      console.error(err);
      showMsg("Failed to delete event", "error");
    } finally {
      setActionLoading(false);
    }
  };

  // ═══════════════════════════════════════════════════════════
  // ARTICLE ACTIONS
  // ═══════════════════════════════════════════════════════════

  const handleOpenAddArticle = () => {
    setEditingArticle(null);
    setArticleFormData({
      slug: "",
      category: "beginner",
      title: "",
      excerpt: "",
      readTime: 5,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      tags: [],
      accent: "card-accent-blue",
      iconName: "Brain",
      content: "",
      featured: false
    });
    setArticleTagInput("");
    setShowArticleForm(true);
  };

  const handleOpenEditArticle = (art: Article) => {
    setEditingArticle(art);
    setArticleFormData({
      slug: art.slug,
      category: art.category,
      title: art.title,
      excerpt: art.excerpt,
      readTime: art.readTime,
      date: art.date,
      tags: art.tags || [],
      accent: art.accent,
      iconName: art.iconName,
      content: art.content,
      featured: !!art.featured
    });
    setArticleTagInput((art.tags || []).join(", "));
    setShowArticleForm(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const parsedTags = articleTagInput
        .split(",")
        .map(t => t.trim())
        .filter(t => t.length > 0);
      
      const toSave = {
        ...articleFormData,
        tags: parsedTags,
        id: editingArticle?.id
      };
      
      await saveArticle(toSave);
      showMsg(editingArticle ? "Article updated successfully" : "Article created successfully", "success");
      setShowArticleForm(false);
      loadData();
    } catch (err) {
      console.error(err);
      showMsg("Failed to save article", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!confirm("Are you sure you want to delete this article?")) return;
    setActionLoading(true);
    try {
      await deleteArticle(id);
      showMsg("Article deleted successfully", "success");
      loadData();
    } catch (err) {
      console.error(err);
      showMsg("Failed to delete article", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleGenerateSlug = () => {
    const generated = articleFormData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setArticleFormData(prev => ({ ...prev, slug: generated }));
  };

  // ═══════════════════════════════════════════════════════════
  // JOIN REQUEST ACTIONS
  // ═══════════════════════════════════════════════════════════

  const handleUpdateJoinStatus = async (id: string, status: JoinRequest["status"]) => {
    setActionLoading(true);
    try {
      await updateJoinRequestStatus(id, status);
      showMsg(`Status updated to ${status}`, "success");
      loadData();
    } catch (err) {
      console.error(err);
      showMsg("Failed to update status", "error");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#09090b]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 admin-sidebar hidden md:flex flex-col justify-between p-6">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <Sparkles className="h-4.5 w-4.5 text-[#ff6b00]" />
            </div>
            <div>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#ff6b00] block">CMS Management</span>
              <span className="text-sm font-semibold tracking-tight">AIC Gwalior</span>
            </div>
          </div>

          <nav className="flex flex-col gap-1.5">
            <button 
              onClick={() => { setActiveTab("overview"); setShowEventForm(false); setShowArticleForm(false); }}
              className={`admin-nav-item ${activeTab === "overview" ? "active" : ""}`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Overview</span>
            </button>
            <button 
              onClick={() => { setActiveTab("events"); setShowEventForm(false); setShowArticleForm(false); }}
              className={`admin-nav-item ${activeTab === "events" ? "active" : ""}`}
            >
              <Calendar className="h-4 w-4" />
              <span>Events Calendar</span>
            </button>
            <button 
              onClick={() => { setActiveTab("articles"); setShowEventForm(false); setShowArticleForm(false); }}
              className={`admin-nav-item ${activeTab === "articles" ? "active" : ""}`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Learn Articles</span>
            </button>
            <button 
              onClick={() => { setActiveTab("join-requests"); setShowEventForm(false); setShowArticleForm(false); }}
              className={`admin-nav-item ${activeTab === "join-requests" ? "active" : ""}`}
            >
              <Users className="h-4 w-4" />
              <span>Join Requests</span>
            </button>
            <button 
              onClick={() => { setActiveTab("subscribers"); setShowEventForm(false); setShowArticleForm(false); }}
              className={`admin-nav-item ${activeTab === "subscribers" ? "active" : ""}`}
            >
              <Mail className="h-4 w-4" />
              <span>Subscribers</span>
            </button>
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-muted uppercase">Signed in as</span>
            <span className="text-xs truncate text-[#e4e4e7]">{user?.email}</span>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors cursor-pointer w-full text-left"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-white/8 flex items-center justify-between px-8 bg-[#09090b]/40 backdrop-blur-md">
          <h2 className="text-sm font-mono uppercase tracking-wider text-[#ff6b00]">
            {activeTab.replace("-", " ")}
          </h2>
          <button 
            onClick={() => loadData(true)}
            disabled={loading}
            className="p-2 rounded-lg border border-white/8 hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-5"
          >
            <RefreshCw className={`h-4 w-4 text-[#a1a1a6] ${loading ? "animate-spin" : ""}`} />
          </button>
        </header>

        {/* Panel Container */}
        <div className="flex-1 p-8 overflow-y-auto">
          {message && (
            <div className={`mb-6 p-4 rounded-xl border text-xs max-w-xl animate-pulse ${
              message.type === "success" 
                ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400" 
                : "border-red-500/20 bg-red-500/5 text-red-400"
            }`}>
              {message.text}
            </div>
          )}

          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#ff6b00] border-t-transparent" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#71717a]">Synchronizing...</span>
              </div>
            </div>
          ) : (
            <>
              {/* OVERVIEW TAB */}
              {activeTab === "overview" && (
                <div className="flex flex-col gap-8">
                  {/* Grid Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <GlassCard interactive={false} className="p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono text-muted uppercase">Events Scheduled</span>
                        <Calendar className="h-5 w-5 text-accent-orange" strokeWidth={1.2} />
                      </div>
                      <span className="text-3xl font-light font-sans">{events.length}</span>
                    </GlassCard>

                    <GlassCard interactive={false} className="p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono text-muted uppercase">Learn Articles</span>
                        <BookOpen className="h-5 w-5 text-accent-blue" strokeWidth={1.2} />
                      </div>
                      <span className="text-3xl font-light font-sans">{articles.length}</span>
                    </GlassCard>

                    <GlassCard interactive={false} className="p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono text-muted uppercase">Member Requests</span>
                        <Users className="h-5 w-5 text-accent-teal" strokeWidth={1.2} />
                      </div>
                      <span className="text-3xl font-light font-sans">
                        {joinRequests.filter(r => r.status === "pending").length}
                        <span className="text-xs text-muted font-normal"> pending / {joinRequests.length}</span>
                      </span>
                    </GlassCard>

                    <GlassCard interactive={false} className="p-6 rounded-2xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono text-muted uppercase">Subscribers</span>
                        <Mail className="h-5 w-5 text-muted" strokeWidth={1.2} />
                      </div>
                      <span className="text-3xl font-light font-sans">{subscribers.length}</span>
                    </GlassCard>
                  </div>

                  {/* Recent Activity */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <GlassCard interactive={false} className="p-6 rounded-2xl">
                      <h3 className="text-sm font-semibold mb-4 border-b border-white/5 pb-2">Pending Member Applications</h3>
                      {joinRequests.filter(r => r.status === "pending").length === 0 ? (
                        <p className="text-xs text-muted">All clear! No pending applications.</p>
                      ) : (
                        <div className="flex flex-col gap-3 max-h-80 overflow-y-auto">
                          {joinRequests.filter(r => r.status === "pending").slice(0, 5).map(req => (
                            <div key={req.id} className="flex justify-between items-center bg-white/2 p-3 rounded-lg border border-white/4">
                              <div>
                                <h4 className="text-xs font-medium">{req.name}</h4>
                                <span className="text-[10px] text-muted font-mono">{req.role} · {req.email}</span>
                              </div>
                              <button 
                                onClick={() => setActiveTab("join-requests")}
                                className="text-[10px] text-[#ff6b00] hover:underline"
                              >
                                Manage
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </GlassCard>

                    <GlassCard interactive={false} className="p-6 rounded-2xl">
                      <h3 className="text-sm font-semibold mb-4 border-b border-white/5 pb-2">Quick Stats</h3>
                      <div className="flex flex-col gap-2 font-mono text-xs text-muted">
                        <div className="flex justify-between">
                          <span>Active Firebase:</span>
                          <span className="text-foreground">Connected</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Firestore Project:</span>
                          <span className="text-foreground">{process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Featured Article:</span>
                          <span className="text-foreground truncate max-w-[200px]">
                            {articles.find(a => a.featured)?.title || "None"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Upcoming Events:</span>
                          <span className="text-foreground">
                            {events.filter(e => e.status === "upcoming").length}
                          </span>
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                </div>
              )}

              {/* EVENTS TAB */}
              {activeTab === "events" && (
                <div className="flex flex-col gap-6">
                  {!showEventForm ? (
                    <>
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-semibold">Events List</h3>
                        <button onClick={handleOpenAddEvent} className="admin-btn admin-btn-primary">
                          <Plus className="h-4 w-4" />
                          <span>Add New Event</span>
                        </button>
                      </div>

                      <GlassCard interactive={false} className="rounded-2xl overflow-hidden p-0 border border-white/8">
                        <table className="admin-table">
                          <thead>
                            <tr>
                              <th>Title & Type</th>
                              <th>Date & Time</th>
                              <th>Location</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {events.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="text-center text-muted text-xs py-8">No events found. Seed defaults or add one.</td>
                              </tr>
                            ) : (
                              events.map((evt) => (
                                <tr key={evt.id}>
                                  <td>
                                    <div className="font-semibold">{evt.title}</div>
                                    <span className="text-[10px] text-muted font-mono">{evt.type}</span>
                                  </td>
                                  <td>
                                    <div>{evt.date}</div>
                                    <span className="text-[10px] text-muted font-mono">{evt.time}</span>
                                  </td>
                                  <td>{evt.location}</td>
                                  <td>
                                    <span className={`admin-badge ${evt.status === "upcoming" ? "badge-pending" : "badge-reviewed"}`}>
                                      {evt.status}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="flex gap-2">
                                      <button 
                                        onClick={() => handleOpenEditEvent(evt)}
                                        className="p-1.5 hover:bg-white/5 rounded border border-white/5 text-muted hover:text-foreground cursor-pointer"
                                      >
                                        <Edit className="h-3.5 w-3.5" />
                                      </button>
                                      <button 
                                        onClick={() => handleDeleteEvent(evt.id!)}
                                        className="p-1.5 hover:bg-red-500/10 rounded border border-white/5 text-muted hover:text-red-400 cursor-pointer"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </GlassCard>
                    </>
                  ) : (
                    <GlassCard interactive={false} className="p-8 rounded-2xl max-w-2xl">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-base font-semibold">
                          {editingEvent ? "Edit Event" : "Create New Event"}
                        </h3>
                        <button 
                          onClick={() => setShowEventForm(false)} 
                          className="p-1.5 rounded-lg border border-white/8 hover:bg-white/5 cursor-pointer text-muted hover:text-foreground"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <form onSubmit={handleSaveEvent} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-1.5">
                          <label className="admin-label">Event Title</label>
                          <input
                            required
                            type="text"
                            value={eventFormData.title}
                            onChange={(e) => setEventFormData(prev => ({ ...prev, title: e.target.value }))}
                            className="admin-input"
                            placeholder="e.g. Tansen AI Hackathon"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Event Type</label>
                            <select
                              value={eventFormData.type}
                              onChange={(e) => setEventFormData(prev => ({ ...prev, type: e.target.value }))}
                              className="admin-input admin-select"
                            >
                              <option value="Launch Event">Launch Event</option>
                              <option value="Masterclass">Masterclass</option>
                              <option value="Hackathon">Hackathon</option>
                              <option value="Seminar">Seminar</option>
                              <option value="Workshop">Workshop</option>
                            </select>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Status</label>
                            <select
                              value={eventFormData.status}
                              onChange={(e) => setEventFormData(prev => ({ ...prev, status: e.target.value as "upcoming" | "past" }))}
                              className="admin-input admin-select"
                            >
                              <option value="upcoming">Upcoming</option>
                              <option value="past">Past</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Date String</label>
                            <input
                              required
                              type="text"
                              value={eventFormData.date}
                              onChange={(e) => setEventFormData(prev => ({ ...prev, date: e.target.value }))}
                              className="admin-input"
                              placeholder="e.g. August 15, 2026"
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Time Frame</label>
                            <input
                              required
                              type="text"
                              value={eventFormData.time}
                              onChange={(e) => setEventFormData(prev => ({ ...prev, time: e.target.value }))}
                              className="admin-input"
                              placeholder="e.g. 4:00 PM – 7:00 PM"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="admin-label">Location / Hall</label>
                          <input
                            required
                            type="text"
                            value={eventFormData.location}
                            onChange={(e) => setEventFormData(prev => ({ ...prev, location: e.target.value }))}
                            className="admin-input"
                            placeholder="e.g. IT Park Gwalior / Virtual"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="admin-label">Description</label>
                          <textarea
                            required
                            rows={3}
                            value={eventFormData.description}
                            onChange={(e) => setEventFormData(prev => ({ ...prev, description: e.target.value }))}
                            className="admin-input"
                            placeholder="Provide summary of the event highlights..."
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="admin-label">Tags (comma-separated)</label>
                          <input
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            className="admin-input"
                            placeholder="e.g. Generative AI, Audio, Hands-on"
                          />
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                          <button 
                            type="button" 
                            onClick={() => setShowEventForm(false)} 
                            className="admin-btn admin-btn-secondary"
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit" 
                            disabled={actionLoading}
                            className="admin-btn admin-btn-primary"
                          >
                            {actionLoading ? "Saving..." : "Save Event"}
                          </button>
                        </div>
                      </form>
                    </GlassCard>
                  )}
                </div>
              )}

              {/* ARTICLES TAB */}
              {activeTab === "articles" && (
                <div className="flex flex-col gap-6">
                  {!showArticleForm ? (
                    <>
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-semibold">Articles List</h3>
                        <button onClick={handleOpenAddArticle} className="admin-btn admin-btn-primary">
                          <Plus className="h-4 w-4" />
                          <span>Add New Article</span>
                        </button>
                      </div>

                      <GlassCard interactive={false} className="rounded-2xl overflow-hidden p-0 border border-white/8">
                        <table className="admin-table">
                          <thead>
                            <tr>
                              <th>Title & Slug</th>
                              <th>Category</th>
                              <th>Read Time</th>
                              <th>Featured</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {articles.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="text-center text-muted text-xs py-8">No articles found. Seed defaults or add one.</td>
                              </tr>
                            ) : (
                              articles.map((art) => (
                                <tr key={art.id}>
                                  <td>
                                    <div className="font-semibold">{art.title}</div>
                                    <span className="text-[10px] text-muted font-mono">{art.slug}</span>
                                  </td>
                                  <td>
                                    <span className="font-mono text-xs uppercase text-[#a1a1a6]">{art.category}</span>
                                  </td>
                                  <td>{art.readTime} mins</td>
                                  <td>
                                    <span className={`admin-badge ${art.featured ? "badge-approved" : "badge-reviewed"}`}>
                                      {art.featured ? "Yes" : "No"}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="flex gap-2">
                                      <button 
                                        onClick={() => handleOpenEditArticle(art)}
                                        className="p-1.5 hover:bg-white/5 rounded border border-white/5 text-muted hover:text-foreground cursor-pointer"
                                      >
                                        <Edit className="h-3.5 w-3.5" />
                                      </button>
                                      <button 
                                        onClick={() => handleDeleteArticle(art.id!)}
                                        className="p-1.5 hover:bg-red-500/10 rounded border border-white/5 text-muted hover:text-red-400 cursor-pointer"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </GlassCard>
                    </>
                  ) : (
                    <GlassCard interactive={false} className="p-8 rounded-2xl max-w-4xl">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-base font-semibold">
                          {editingArticle ? "Edit Article" : "Create New Article"}
                        </h3>
                        <button 
                          onClick={() => setShowArticleForm(false)} 
                          className="p-1.5 rounded-lg border border-white/8 hover:bg-white/5 cursor-pointer text-muted hover:text-foreground"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <form onSubmit={handleSaveArticle} className="flex flex-col gap-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Article Title</label>
                            <input
                              required
                              type="text"
                              value={articleFormData.title}
                              onChange={(e) => setArticleFormData(prev => ({ ...prev, title: e.target.value }))}
                              className="admin-input"
                              placeholder="e.g. Fine-Tuning Llama 3 on dialect"
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Slug (url path)</label>
                            <div className="flex gap-2">
                              <input
                                required
                                type="text"
                                value={articleFormData.slug}
                                onChange={(e) => setArticleFormData(prev => ({ ...prev, slug: e.target.value }))}
                                className="admin-input"
                                placeholder="fine-tuning-llama-3"
                              />
                              <button 
                                type="button" 
                                onClick={handleGenerateSlug}
                                className="admin-btn admin-btn-secondary text-[10px]"
                              >
                                Auto
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Category</label>
                            <select
                              value={articleFormData.category}
                              onChange={(e) => setArticleFormData(prev => ({ ...prev, category: e.target.value as ArticleCategory }))}
                              className="admin-input admin-select"
                            >
                              <option value="beginner">Beginner</option>
                              <option value="intermediate">Intermediate</option>
                              <option value="advanced">Advanced</option>
                              <option value="research">Research</option>
                            </select>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Read Time (minutes)</label>
                            <input
                              required
                              type="number"
                              min={1}
                              value={articleFormData.readTime}
                              onChange={(e) => setArticleFormData(prev => ({ ...prev, readTime: parseInt(e.target.value) || 1 }))}
                              className="admin-input"
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Display Date</label>
                            <input
                              required
                              type="text"
                              value={articleFormData.date}
                              onChange={(e) => setArticleFormData(prev => ({ ...prev, date: e.target.value }))}
                              className="admin-input"
                              placeholder="e.g. Jul 05, 2026"
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Featured Status</label>
                            <select
                              value={articleFormData.featured ? "true" : "false"}
                              onChange={(e) => setArticleFormData(prev => ({ ...prev, featured: e.target.value === "true" }))}
                              className="admin-input admin-select"
                            >
                              <option value="false">Standard</option>
                              <option value="true">Featured Page Hero</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Accent Theme</label>
                            <select
                              value={articleFormData.accent}
                              onChange={(e) => setArticleFormData(prev => ({ ...prev, accent: e.target.value }))}
                              className="admin-input admin-select"
                            >
                              <option value="card-accent-blue">Cerulean Blue</option>
                              <option value="card-accent-orange">Ember Orange</option>
                              <option value="card-accent-teal">Muted Teal</option>
                            </select>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="admin-label">Aesthetic Icon</label>
                            <select
                              value={articleFormData.iconName}
                              onChange={(e) => setArticleFormData(prev => ({ ...prev, iconName: e.target.value }))}
                              className="admin-input admin-select"
                            >
                              <option value="Brain">Brain (Concepts)</option>
                              <option value="Mic2">Mic (Generative Audio)</option>
                              <option value="Code2">Code (MLOps/Sprints)</option>
                              <option value="Lightbulb">Lightbulb (Prompts)</option>
                              <option value="Zap">Zap (Optimization)</option>
                              <option value="Users">Users (Ethics/Social)</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="admin-label">Short Excerpt (Grid Card Preview)</label>
                          <input
                            required
                            type="text"
                            value={articleFormData.excerpt}
                            onChange={(e) => setArticleFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                            className="admin-input"
                            placeholder="Provide a summary sentence to display in the catalog grid..."
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="admin-label">Tags (comma-separated)</label>
                          <input
                            type="text"
                            value={articleTagInput}
                            onChange={(e) => setArticleTagInput(e.target.value)}
                            className="admin-input"
                            placeholder="e.g. LLMs, Quantization, local-dev"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="admin-label">Article Body Content (Markdown supported)</label>
                          <textarea
                            required
                            rows={12}
                            value={articleFormData.content}
                            onChange={(e) => setArticleFormData(prev => ({ ...prev, content: e.target.value }))}
                            className="admin-input font-mono text-xs leading-relaxed"
                            placeholder="Write in Markdown. E.g.\n## Heading 2\nWrite paragraphs..."
                          />
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                          <button 
                            type="button" 
                            onClick={() => setShowArticleForm(false)} 
                            className="admin-btn admin-btn-secondary"
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit" 
                            disabled={actionLoading}
                            className="admin-btn admin-btn-primary"
                          >
                            {actionLoading ? "Saving..." : "Save Article"}
                          </button>
                        </div>
                      </form>
                    </GlassCard>
                  )}
                </div>
              )}

              {/* JOIN REQUESTS TAB */}
              {activeTab === "join-requests" && (
                <div className="flex flex-col gap-4">
                  <h3 className="text-base font-semibold">Member Applications</h3>

                  <GlassCard interactive={false} className="rounded-2xl overflow-hidden p-0 border border-white/8">
                    <div className="overflow-x-auto">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Applicant</th>
                            <th>Role & Bio</th>
                            <th>Profiles</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {joinRequests.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="text-center text-muted text-xs py-8">No member applications received yet.</td>
                            </tr>
                          ) : (
                            joinRequests.map((req) => (
                              <tr key={req.id}>
                                <td className="align-top">
                                  <div className="font-semibold text-foreground">{req.name}</div>
                                  <div className="text-xs text-muted">{req.email}</div>
                                  <span className="text-[9px] font-mono text-muted block mt-1">
                                    {new Date(req.submittedAt).toLocaleDateString()}
                                  </span>
                                </td>
                                <td className="align-top max-w-sm">
                                  <span className="admin-badge badge-pending mb-2 uppercase text-[9px] tracking-wider font-mono">
                                    {req.role}
                                  </span>
                                  <p className="text-xs text-[#a1a1a6] mt-1 whitespace-pre-wrap">{req.bio}</p>
                                </td>
                                <td className="align-top">
                                  <div className="flex flex-col gap-1.5 text-xs">
                                    {req.github && (
                                      <a href={req.github} target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline flex items-center gap-1">
                                        GitHub <ExternalLink className="h-3 w-3" />
                                      </a>
                                    )}
                                    {req.linkedin && (
                                      <a href={req.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline flex items-center gap-1">
                                        LinkedIn <ExternalLink className="h-3 w-3" />
                                      </a>
                                    )}
                                  </div>
                                </td>
                                <td className="align-top">
                                  <span className={`admin-badge ${
                                    req.status === "pending" 
                                      ? "badge-pending" 
                                      : req.status === "reviewed" 
                                        ? "badge-reviewed" 
                                        : "badge-approved"
                                  }`}>
                                    {req.status}
                                  </span>
                                </td>
                                <td className="align-top">
                                  <div className="flex flex-col gap-1.5">
                                    {req.status !== "reviewed" && (
                                      <button 
                                        onClick={() => handleUpdateJoinStatus(req.id!, "reviewed")}
                                        disabled={actionLoading}
                                        className="admin-btn admin-btn-secondary text-[10px] py-1 cursor-pointer"
                                      >
                                        Mark Reviewed
                                      </button>
                                    )}
                                    {req.status !== "approved" && (
                                      <button 
                                        onClick={() => handleUpdateJoinStatus(req.id!, "approved")}
                                        disabled={actionLoading}
                                        className="admin-btn admin-btn-primary text-[10px] py-1 bg-emerald-600 hover:bg-emerald-500 cursor-pointer"
                                      >
                                        Approve Member
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </GlassCard>
                </div>
              )}

              {/* SUBSCRIBERS TAB */}
              {activeTab === "subscribers" && (
                <div className="flex flex-col gap-4">
                  <h3 className="text-base font-semibold">Newsletter Subscribers</h3>

                  <GlassCard interactive={false} className="rounded-2xl overflow-hidden p-0 border border-white/8 max-w-xl">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Subscriber Email</th>
                          <th>Subscribed Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {subscribers.length === 0 ? (
                          <tr>
                            <td colSpan={2} className="text-center text-muted text-xs py-8">No newsletter subscribers yet.</td>
                          </tr>
                        ) : (
                          subscribers.map((sub) => (
                            <tr key={sub.id}>
                              <td>{sub.email}</td>
                              <td className="font-mono text-xs text-muted">
                                {new Date(sub.subscribedAt).toLocaleString()}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </GlassCard>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
