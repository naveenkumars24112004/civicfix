"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Report = { id: number; title: string; description: string; location: string; area: string; category: string; status: string; createdAt: string };
const categories = ["Streetlight", "Waste", "Road safety", "Water leak", "Accessibility", "Other"];
const contact = /\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|(?:\+?\d[\d\s().-]{8,}\d)/i;

export default function CivicFixApp({ signedIn, isAdmin, signInPath }: { signedIn: boolean; isAdmin: boolean; signInPath: string }) {
  const [reports, setReports] = useState<Report[]>([]);
  const [next, setNext] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [form, setForm] = useState({ title: "", description: "", location: "", area: "", category: "Streetlight" });
  const load = useCallback(async (before?: number) => {
    setLoading(true);
    try {
      const response = await fetch(before ? "/api/reports?before=" + before : "/api/reports", { cache: "no-store" });
      if (!response.ok) throw new Error("Unable to load reports right now");
      const data = await response.json();
      setReports(current => before ? current.concat(data.reports) : data.reports);
      setNext(data.next);
      setError("");
    } catch { setError("Unable to load reports right now. Please try again."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { const timer = setTimeout(() => void load(), 0); return () => clearTimeout(timer); }, [load]);
  const visible = reports.filter((r) => (category === "All" || r.category === category) && `${r.title} ${r.description} ${r.location} ${r.area}`.toLowerCase().includes(search.toLowerCase()));
  const risk = contact.test(`${form.title} ${form.description} ${form.location} ${form.area}`);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (risk || busy) return;
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/reports", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to publish report");
      setForm({ title: "", description: "", location: "", area: "", category: "Streetlight" });
      setMessage(`Report #${data.id} published. Thank you for helping your community.`);
      await load();
    } catch (reason) { setMessage(reason instanceof Error ? reason.message : "Unable to publish report"); }
    finally { setBusy(false); }
  }
  async function removeTest(report: Report) {
    if (!window.confirm("Delete test #" + report.id + " " + report.title + "?")) return;
    setBusy(true);
    try {
      const response = await fetch("/api/reports/" + report.id, {
        method: "DELETE", headers: { "content-type": "application/json" },
        body: JSON.stringify({title: report.title})
      });
      if (!response.ok) throw new Error();
      await load();
    } catch { setMessage("Unable to delete test report."); }
    finally { setBusy(false); }
  }

  async function updateStatus(id: number, status: string) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(`/api/reports/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ status }) });
      if (!response.ok) throw new Error("Unable to update report status");
      setReports(current => current.map(r => r.id === id ? { ...r, status } : r));
      setMessage(`Report #${id} marked ${status}.`);
    } catch { await load(); setMessage("Update failed. Check the latest status and try again."); }
    finally { setBusy(false); }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><div className="shell nav"><Link className="brand" href="/"><span className="brandmark">✳</span>CivicFix</Link><nav aria-label="Main navigation"><a href="#reports">Reports</a><a href="#report">Report an issue</a><a href="#how">How it works</a></nav></div></header>
    <main id="main">
      <section className="hero"><div className="shell"><span className="eyebrow">LOCAL PROBLEMS, SHARED PROGRESS</span><h1>A better street starts with a clear report.</h1><p>Share a local infrastructure issue, see what neighbors have reported, and follow its status in one place.</p><a className="button" href="#report">Report an issue</a><div className="stats"><span><strong>{reports.length}</strong> reports loaded</span><span><strong>{reports.filter(r => r.status === "Open").length}</strong> open</span><span><strong>{reports.filter(r => r.status === "Resolved").length}</strong> resolved</span></div></div></section>
      <section id="reports" className="shell section"><div className="section-heading"><div><span className="eyebrow">COMMUNITY BOARD</span><h2>Reports near you</h2></div><span>Shared reports · updated live</span></div><div className="filters"><label><span className="sr-only">Search reports</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by issue or location" /></label><label><span className="sr-only">Filter category</span><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label></div>{error&&<p role="alert" className="notice">{error} <button onClick={()=>void load()}>Retry</button></p>}{loading?<p className="empty">Loading reports…</p>:visible.length?<div className="grid">{visible.map(r=><article className="card" key={r.id}><div className="cardtop"><span className="tag">{r.category}</span><span className="status">{r.status}</span></div>
{isAdmin && r.status !== "Resolved" && <button className="button" disabled={busy}
  onClick={()=>void updateStatus(r.id, r.status === "Open" ? "In review" : r.status === "In review" ? "Approved" : "Resolved")}>
  {r.status === "Open" ? "Start review" : r.status === "In review" ? "Approve report" : "Mark resolved"}
</button>}
{isAdmin && r.status === "Resolved" && r.title.startsWith("TEST ONLY") &&
  <button disabled={busy} onClick={()=>void removeTest(r)}>Delete test #{r.id}</button>}
<h3>{r.title}</h3><p>{r.description}</p><div className="place">⌖ {r.location} · {r.area}</div><div className="cardfoot">Report #{r.id} · {r.createdAt.slice(0,10)}</div></article>)}</div>:<p className="empty">No reports match yet. Try another search or filter.</p>}
{next && <button className="button" disabled={loading || busy} onClick={()=>void load(next)}>Load older reports</button>}
{isAdmin && <p role="status">{message}</p>}</section>
      <section id="report" className="section form-section"><div className="shell form-grid"><div><span className="eyebrow">MAKE IT COUNT</span><h2>Tell us what needs fixing.</h2><p>A useful report describes a public landmark and why the problem matters. Reports are public. Please leave out names, contact information, and home addresses.</p><div className="tip"><strong>Before you publish</strong><p>This is a community tool, not an emergency or government service. For immediate danger, contact the appropriate local service.</p></div></div><div className="panel">{!signedIn?<div><h3>Sign in to publish</h3><p>Everyone can read reports. Publishing requires a ChatGPT account to help prevent spam.</p><a className="button" href={signInPath} target="_top">Sign in with ChatGPT</a></div>:<form onSubmit={submit}><label>Short title<input required minLength={8} maxLength={90} value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Broken streetlight near library" /></label><label>What happened?<textarea required minLength={15} maxLength={500} rows={5} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe the problem and its impact" /></label><div className="pair"><label>Public landmark<input required minLength={3} maxLength={100} value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Central Library" /></label><label>Area<input required minLength={2} maxLength={60} value={form.area} onChange={e=>setForm({...form,area:e.target.value})} placeholder="Central" /></label></div><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>{risk&&<p className="notice" role="alert">Remove email or phone numbers before publishing.</p>}<button className="button full" disabled={busy||risk}>{busy?"Publishing…":"Publish public report"}</button><p role="status" aria-live="polite">{message}</p></form>}</div></div></section>
      <section id="how" className="shell section how"><span className="eyebrow">HOW IT WORKS</span><h2>Small reports can lead to big fixes.</h2><div className="grid"><div className="card"><h3>1. Describe</h3><p>Tell the community what happened at a public place.</p></div><div className="card"><h3>2. Share</h3><p>Your report joins the live board after you sign in.</p></div><div className="card"><h3>3. Follow</h3><p>A reviewer checks and approves the report before marking it resolved.</p></div></div></section>
    </main><footer className="shell footer">CivicFix community prototype · Not an emergency or government service · <a href="https://github.com/naveenkumars24112004/civicfix/blob/main/PRIVACY.md">Privacy</a></footer>
  </>;
}
