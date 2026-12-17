/* =========================================================
   SUPABASE CONFIG — Forum cộng đồng

   Setup 1 lần:
   1) Tạo project tại https://supabase.com
   2) SQL Editor → chạy docs/supabase-forum.sql
   3) Project Settings → API Keys → copy Publishable key
      (hoặc Legacy anon public key dạng eyJ...)
   4) Dán url + anonKey bên dưới
   5) Redeploy / hard-refresh

   Publishable/anon key là public (RLS bảo vệ data).
   Không dán Secret / service_role key.
========================================================= */

window.TuviSupabaseConfig = {
  url: "https://esiogvfperbwmxwvkaoy.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzaW9ndmZwZXJid214d3ZrYW95Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxODY0MjMsImV4cCI6MjExMTc2MjQyM30.iZ8XPJOsoe0tl_GsJixwX4W-Slvk7prhOAB1ytj6bXs",
  bucket: "chart-shares",
  configured() {
    const url = String(this.url || "").trim();
    const key = String(this.anonKey || "").trim();
    return !!(
      url
      &&
      key
      &&
      !url.includes("YOUR_")
      &&
      !key.includes("YOUR_")
    );
  }
};
