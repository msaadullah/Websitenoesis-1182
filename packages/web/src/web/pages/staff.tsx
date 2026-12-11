import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authClient } from "../lib/auth";
import {
  staffQuery,
  inquiryQuery,
  deleteMutation,
  statusMutation,
  purgeMutation,
  exportMutation,
  siteQuery,
  saveContentMutation,
} from "../queries/site";
import { PageIntro, Label, Seo } from "../components/site";
import type { SiteContent } from "../../shared/content";

export default function Staff() {
  const { data: session, isPending } = authClient.useSession();
  const qc = useQueryClient();
  const access = useQuery({ ...staffQuery(), enabled: !!session });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState("inquiries");
  async function signIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const d = new FormData(e.currentTarget);
    try {
      const r = await authClient.signIn.email({
        email: String(d.get("email")),
        password: String(d.get("password")),
      });
      if (r.error) setError(r.error.message ?? "Sign-in failed.");
    } catch {
      setError("Unable to sign in. Please retry.");
    } finally {
      setBusy(false);
    }
  }
  async function google() {
    setError("");
    setBusy(true);
    try {
      const result = await authClient.managedAuth.signIn({
        provider: "google",
      });
      if (result.error && result.error.code !== "POPUP_CLOSED")
        setError(result.error.message ?? "Sign-in failed.");
    } catch {
      setError("Unable to sign in with Google.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Seo
        title="Staff access"
        description="Authorized staff administration for Noesis Consultancy."
      />
      <PageIntro
        label="STAFF WORKSPACE"
        title="Behind the"
        accent="perspective."
        description="A protected workspace for inquiries and site content. Access is restricted to verified, allowlisted staff accounts."
      />
      <section className="container section staff-section">
        {isPending ? (
          <p aria-live="polite">Checking your session…</p>
        ) : !session ? (
          <div className="signin-panel">
            <Label>AUTHORIZED STAFF ONLY</Label>
            <h2>Welcome back.</h2>
            <button
              className="button secondary"
              disabled={busy}
              onClick={google}
            >
              Continue with Google
            </button>
            <p className="signin-divider">or use a provisioned email account</p>
            <form onSubmit={signIn}>
              <label>
                Email
                <input
                  type="email"
                  aria-label="Email"
                  name="email"
                  autoComplete="username"
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  aria-label="Password"
                  name="password"
                  autoComplete="current-password"
                  required
                />
              </label>
              <button className="button" disabled={busy}>
                {busy ? "Signing in…" : "Sign in"}
              </button>
            </form>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <small>
              No public staff registration. Sign in with the Google account
              authorized by the owner. Email/password accounts must be
              provisioned and verified by a trusted administrator.
            </small>
          </div>
        ) : (
          <>
            <div className="staff-toolbar">
              <p>Signed in as {session.user.email}</p>
              <button
                className="button secondary"
                onClick={async () => {
                  await authClient.signOut();
                  qc.clear();
                }}
              >
                Sign out
              </button>
            </div>
            {access.isLoading ? (
              <p aria-live="polite">Verifying staff authorization…</p>
            ) : access.isError ? (
              <div className="error" role="alert">
                <h3>Staff access is not authorized.</h3>
                <p>{access.error.message}</p>
                <p>
                  Ask the owner to configure STAFF_EMAIL_ALLOWLIST and verify
                  your account. Signing in alone does not grant access.
                </p>
                <button onClick={() => access.refetch()}>Recheck access</button>
              </div>
            ) : (
              <>
                <div className="filter-tabs staff-tabs">
                  <button
                    className={tab === "inquiries" ? "selected" : ""}
                    onClick={() => setTab("inquiries")}
                  >
                    Inquiries
                  </button>
                  <button
                    className={tab === "content" ? "selected" : ""}
                    onClick={() => setTab("content")}
                  >
                    Content editor
                  </button>
                </div>
                {tab === "inquiries" ? (
                  <InquiryManager
                    retentionDays={access.data?.retentionDays ?? 365}
                  />
                ) : (
                  <ContentEditor />
                )}
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}
function InquiryManager({ retentionDays }: { retentionDays: number }) {
  const query = useQuery(inquiryQuery());
  const del = useMutation(deleteMutation());
  const status = useMutation(statusMutation());
  const purge = useMutation(purgeMutation());
  const exp = useMutation(exportMutation());
  const [notice, setNotice] = useState("");
  async function action(work: () => Promise<unknown>, success: string) {
    setNotice("");
    try {
      await work();
      setNotice(success);
      await query.refetch();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Action failed.");
    }
  }
  async function download() {
    try {
      const data = await exp.mutateAsync(undefined);
      const url = URL.createObjectURL(
        new Blob(["﻿" + data.csv], { type: "text/csv;charset=utf-8" }),
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = "noesis-inquiries.csv";
      a.click();
      URL.revokeObjectURL(url);
      setNotice("CSV exported. Handle it as private personal data.");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Export failed.");
    }
  }
  const busy = del.isPending || status.isPending || purge.isPending;
  return (
    <div>
      <div className="staff-toolbar">
        <div>
          <h2>Inquiry review</h2>
          <p>
            Latest 1,000 inquiries shown. Export includes all records.
            Retention: {retentionDays} days; purge is manual.
          </p>
        </div>
        <div className="toolbar-actions">
          <button
            className="button secondary"
            onClick={download}
            disabled={exp.isPending}
          >
            {exp.isPending ? "Exporting…" : "Export CSV"}
          </button>
          <button
            className="button secondary"
            disabled={busy}
            onClick={() => {
              if (
                window.confirm(
                  `Permanently delete inquiries older than ${retentionDays} days?`,
                )
              )
                action(async () => {
                  const r = await purge.mutateAsync(undefined);
                  setNotice(`${r.deleted} inquiries deleted.`);
                }, "Retention purge completed.");
            }}
          >
            Purge expired
          </button>
        </div>
      </div>
      {notice && (
        <p aria-live="polite" className="action-notice">
          {notice}
        </p>
      )}
      {query.isLoading ? (
        <p aria-live="polite">Loading inquiries…</p>
      ) : query.isError ? (
        <div className="error">
          Unable to load inquiries.{" "}
          <button onClick={() => query.refetch()}>Retry</button>
        </div>
      ) : !query.data?.length ? (
        <div className="empty-state">
          <h3>No inquiries yet.</h3>
          <p>New contact submissions will appear here.</p>
        </div>
      ) : (
        <div className="inquiry-list">
          {query.data.map((r) => (
            <details key={r.id}>
              <summary>
                <span>
                  <strong>{r.name}</strong> · {r.company}
                </span>
                <span className="tag">{r.status}</span>
                <time>{new Date(r.createdAt).toLocaleDateString()}</time>
              </summary>
              <div className="inquiry-body">
                <div>
                  <a href={`mailto:${r.email}`}>{r.email}</a>
                  <p>
                    {r.phone || "No phone"} · {r.jobTitle || "No job title"}
                  </p>
                  <h3>{r.service}</h3>
                  <p className="challenge-text">{r.challenge}</p>
                  <small>
                    Reference: {r.id}
                    <br />
                    Source: {r.source} · Submitted:{" "}
                    {new Date(r.createdAt).toISOString()}
                    <br />
                    Consent: {r.consent ? "yes" : "no"} — {r.consentText}
                  </small>
                </div>
                <div className="toolbar-actions">
                  <label>
                    Status
                    <select
                      value={r.status}
                      disabled={busy}
                      onChange={(e) =>
                        action(
                          () =>
                            status.mutateAsync({
                              id: r.id,
                              status: e.target.value as
                                "new" | "reviewed" | "closed",
                            }),
                          "Status saved.",
                        )
                      }
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="closed">Closed</option>
                    </select>
                  </label>
                  <button
                    className="button danger"
                    disabled={busy}
                    onClick={() => {
                      if (
                        window.confirm(
                          "Permanently delete this inquiry? This cannot be undone.",
                        )
                      )
                        action(
                          () => del.mutateAsync({ id: r.id }),
                          "Inquiry deleted.",
                        );
                    }}
                  >
                    Delete permanently
                  </button>
                </div>
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
function ContentEditor() {
  const query = useQuery(siteQuery());
  const save = useMutation(saveContentMutation());
  const qc = useQueryClient();
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [section, setSection] = useState("services");
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (query.data && !draft) setDraft(structuredClone(query.data));
  }, [query.data, draft]);
  if (query.isError) return <p className="error">Content could not load.</p>;
  if (query.isLoading || !draft)
    return <p aria-live="polite">Loading editable content…</p>;
  const list = section === "services" ? draft.services : draft.articles;
  const record = section === "privacy" ? draft.privacy : list[index];
  function update(key: string, value: string) {
    setDraft((old) => {
      if (!old) return old;
      const d = structuredClone(old);
      const item =
        section === "privacy"
          ? d.privacy
          : section === "services"
            ? d.services[index]
            : d.articles[index];
      if (item) Object.assign(item, { [key]: value });
      return d;
    });
  }
  async function publish() {
    setNotice("");
    try {
      await save.mutateAsync(draft!);
      await qc.invalidateQueries(siteQuery());
      setNotice("Content published. Public pages now use this version.");
    } catch (e) {
      setNotice(
        e instanceof Error
          ? e.message
          : "Invalid content. Check fields and unique slugs.",
      );
    }
  }
  return (
    <div className="cms">
      <div className="staff-toolbar">
        <div>
          <h2>Site content</h2>
          <p>
            Plain text only. Blank lines create paragraphs. Changes go live when
            saved.
          </p>
        </div>
        <button className="button" onClick={publish} disabled={save.isPending}>
          {save.isPending ? "Publishing…" : "Save & publish"}
        </button>
      </div>
      <div className="filter-tabs">
        {["services", "articles", "privacy"].map((s) => (
          <button
            key={s}
            className={section === s ? "selected" : ""}
            onClick={() => {
              setSection(s);
              setIndex(0);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      {notice && (
        <p className="action-notice" aria-live="polite">
          {notice}
        </p>
      )}
      {section !== "privacy" && (
        <div className="cms-select">
          <label>
            Entry
            <select
              value={index}
              onChange={(e) => setIndex(Number(e.target.value))}
            >
              {list.map((s, i) => (
                <option key={i} value={i}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <button
            className="button secondary"
            onClick={() => {
              const n = list.length;
              setDraft((old) => {
                const d = structuredClone(old!);
                if (section === "services")
                  d.services.push({
                    slug: `new-service-${Date.now()}`,
                    title: "New service — replace before publishing",
                    short: "Replace this placeholder",
                    description: "Replace this placeholder description",
                    category: "Strategy",
                    body: "Replace this placeholder with verified service information.",
                    deliverables: "Define deliverables",
                  });
                else
                  d.articles.push({
                    slug: `new-perspective-${Date.now()}`,
                    title: "New perspective — replace before publishing",
                    category: "Strategy",
                    date: new Date().toISOString().slice(0, 10),
                    readTime: "3 min read",
                    excerpt: "Replace this placeholder excerpt",
                    body: "Replace this placeholder with your reviewed editorial perspective.",
                  });
                return d;
              });
              setIndex(n);
            }}
          >
            Add entry
          </button>
          <button
            className="button danger"
            onClick={() => {
              if (
                window.confirm(
                  "Remove this content entry from the draft? Save to publish the removal.",
                )
              ) {
                setDraft((old) => {
                  const d = structuredClone(old!);
                  if (section === "services") d.services.splice(index, 1);
                  else d.articles.splice(index, 1);
                  return d;
                });
                setIndex(0);
              }
            }}
          >
            Remove entry
          </button>
        </div>
      )}
      {record ? (
        <div className="form-grid">
          {Object.entries(record).map(([key, value]) => (
            <label
              className={
                [
                  "body",
                  "consent",
                  "description",
                  "excerpt",
                  "deliverables",
                ].includes(key)
                  ? "full-width"
                  : ""
              }
              key={`${section}-${index}-${key}`}
            >
              {key}
              {key === "body" || key === "consent" ? (
                <textarea
                  aria-label={key}
                  rows={key === "body" ? 14 : 3}
                  value={value}
                  onChange={(e) => update(key, e.target.value)}
                />
              ) : (
                <input
                  aria-label={key}
                  value={value}
                  onChange={(e) => update(key, e.target.value)}
                />
              )}
            </label>
          ))}
        </div>
      ) : (
        <p>No entries. Add one to begin.</p>
      )}
      <p className="editorial-note">
        Verify every claim. Replace all launch placeholders. Slugs must be
        unique lowercase words separated by hyphens; changing one changes the
        page URL.
      </p>
    </div>
  );
}
