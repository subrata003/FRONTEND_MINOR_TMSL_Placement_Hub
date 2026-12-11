# Auto-Refresh Architecture (Without WebSockets)

This project uses **Smart Background Polling + Tab-Focus Refresh** via the reusable [`useAutoRefresh`](file:///d:/all%20web/MERN/MERNproject/New_minor_TMSL/FRONTEND_MINOR_TMSL_Placement_Hub/src/hooks/useAutoRefresh.js) hook so student and admin views stay up to date automatically without Socket.io.

---

## How It Works

1. **Initial Load (`silent = false`)**
   - When a page mounts, its fetch function runs with `silent = false`, showing the normal loading spinner and error alerts if a request fails.
2. **Visible-Tab Background Polling (`silent = true`)**
   - `useAutoRefresh` runs a timer (default `15000ms` / 15 seconds).
   - Before polling, it checks `document.visibilityState === "visible"`. If the browser tab is minimized or in the background, **no network requests are sent**.
3. **Instant Tab / Window Focus Refresh**
   - Listening to `visibilitychange` and `window.focus`, `useAutoRefresh` triggers an immediate silent refresh whenever the user switches back to the portal tab or window.
   - A `minGapMs` guard (default `2000ms`) prevents duplicate requests when `visibilitychange` and `focus` fire together.
4. **Zero-Flicker Silent Updates**
   - On background runs (`silent = true`), pages skip `setLoading(true)` and suppress error banners so the UI updates smoothly without spinners or losing scroll position.
5. **Paused During Open Dialogs**
   - Pages with edit/action modals (e.g., `Jobs`, `ManageJobs`, `ApplicationManagement`, `ManageStudents`, `Company`, `Interview`, `Interviews`) pass `enabled: !isModalOpen` so background refreshes don't interrupt active form input.

---

## Hook API (`src/hooks/useAutoRefresh.js`)

```js
useAutoRefresh(refreshFn, {
  intervalMs = 15000,   // Polling interval in ms (set 0 to disable timer)
  enabled = true,       // Pause/resume auto-refresh dynamically
  refreshOnFocus = true,// Refresh when tab becomes visible or window gains focus
  minGapMs = 2000,      // Minimum cooldown between focus-triggered refreshes
});
```

### Example Usage in Any Page

```jsx
const loadData = useCallback(async (silent = false) => {
  try {
    if (!silent) {
      setLoading(true);
      setError("");
    }
    const res = await API.get("/endpoint");
    setItems(res.data);
  } catch (err) {
    if (!silent) {
      setError(err.response?.data?.message || "Failed to load data.");
    }
  } finally {
    if (!silent) setLoading(false);
  }
}, []);

useEffect(() => {
  const timer = setTimeout(() => loadData(false), 0);
  return () => clearTimeout(timer);
}, [loadData]);

useAutoRefresh(loadData, { intervalMs: 15000 });
```

---

## Pages Enabled

| Portal | Page | Interval | Pauses When Modal Open |
| --- | --- | --- | --- |
| Student | `Dashboard.jsx` | 15s | — |
| Student | `Jobs.jsx` | 15s | Job details modal |
| Student | `Applications.jsx` | 15s | — |
| Student | `Interviews.jsx` | 15s | Interview details modal |
| Student | `Results.jsx` | 15s | — |
| Student | `Notifications.jsx` | 10s | — |
| Admin | `AdminDashboard.jsx` | 15s | — |
| Admin | `ManageJobs.jsx` | 15s | Create/Edit/Confirm modal |
| Admin | `ApplicationManagement.jsx` | 15s | Schedule/Reject modal |
| Admin | `Interview.jsx` | 15s | Cancel confirmation modal |
| Admin | `ManageStudents.jsx` | 20s | Student details/Delete modal |
| Admin | `Company.jsx` | 20s | Add/Edit company modal |
