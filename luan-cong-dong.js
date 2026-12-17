/* =========================================================
   CỘNG ĐỒNG — panel phải lá số
   1) Forum (đăng / like / comment / share)
   2) Chat realtime (emoji + meme)
========================================================= */

(() => {
  "use strict";

  const TOPICS = [
    { id: "cuoi", label: "Cưới xin" },
    { id: "tai", label: "Tài lộc" },
    { id: "quan", label: "Công danh" },
    { id: "suc", label: "Sức khỏe" },
    { id: "tang", label: "Tang gia" },
    { id: "con", label: "Con cái" },
    { id: "di", label: "Đi xa" },
    { id: "khac", label: "Khác" }
  ];

  const EMOJIS = [
    "😀", "😂", "🤣", "😊", "😍", "🥰", "😎", "🤔",
    "😢", "😭", "😡", "🔥", "✨", "💯", "🙏", "👏",
    "💪", "❤️", "💖", "⭐", "🌙", "🔮", "💰", "💍"
  ];

  const MEMES = [
    { id: "nice", label: "NICE", face: "😎" },
    { id: "cry", label: "Khóc", face: "😭" },
    { id: "rich", label: "Giàu", face: "🤑" },
    { id: "love", label: "Duyên", face: "💘" },
    { id: "shock", label: "Sốc", face: "😱" },
    { id: "ok", label: "OK", face: "👌" },
    { id: "fire", label: "Cháy", face: "🔥" },
    { id: "pray", label: "Cầu", face: "🙏" }
  ];

  /* Bộ icon kiểu Yahoo Messenger cổ điển */
  const YAHOO_ICONS = [
    { id: "y_happy", code: ":)", face: "🙂", label: "Cười" },
    { id: "y_smile", code: ":D", face: "😃", label: "Cười to" },
    { id: "y_wink", code: ";)", face: "😉", label: "Nháy" },
    { id: "y_tongue", code: ":P", face: "😛", label: "Lè lưỡi" },
    { id: "y_love", code: ":x", face: "😍", label: "Yêu" },
    { id: "y_kiss", code: ":*", face: "😘", label: "Hôn" },
    { id: "y_sad", code: ":(", face: "🙁", label: "Buồn" },
    { id: "y_cry", code: ":((", face: "😭", label: "Khóc" },
    { id: "y_angry", code: "X(", face: "😠", label: "Giận" },
    { id: "y_shock", code: ":O", face: "😮", label: "Sốc" },
    { id: "y_confused", code: ":-S", face: "😖", label: "Rối" },
    { id: "y_cool", code: "B-)", face: "😎", label: "Cool" },
    { id: "y_nerd", code: ":-B", face: "🤓", label: "Mọt" },
    { id: "y_sick", code: ":-&", face: "🤒", label: "Ốm" },
    { id: "y_angel", code: "O:)", face: "😇", label: "Thiên thần" },
    { id: "y_devil", code: ">:)", face: "😈", label: "Quỷ" },
    { id: "y_think", code: ":-?", face: "🤔", label: "Nghĩ" },
    { id: "y_sleepy", code: "|-)", face: "😴", label: "Buồn ngủ" },
    { id: "y_bye", code: "=;", face: "👋", label: "Bye" },
    { id: "y_clap", code: "=D>", face: "👏", label: "Vỗ tay" }
  ];

  const FP_KEY = "tuvi_forum_fp";
  const NICK_KEY = "tuvi_forum_nick";
  const MY_MSG_KEY = "tuvi_chat_my_ids";
  const ROOM_KEY = "tuvi_chat_room";
  const MAX_IMAGES = 3;
  const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
  const CHAT_PIN_LIMIT = 3;
  const PUBLIC_ROOM_ID = "00000000-0000-4000-8000-000000000001";

  let mainTab = "forum";
  let forumView = "feed";
  let activeTopic = "";
  let activePostId = "";
  let pendingFiles = [];
  let client = null;
  let chatChannel = null;
  let chatCache = [];
  let emojiOpen = false;
  let sheetOpen = false;
  let unreadChat = 0;
  let fabUiBound = false;
  let authUser = null;
  let authNick = "";
  let authReady = false;
  let roomsEnabled = true;
  let activeRoomId = PUBLIC_ROOM_ID;
  let myRooms = [];
  let authListenerBound = false;
  let lastChatSendAt = 0;
  let notifAsked = false;
  const CHAT_SEND_GAP_MS = 2000;

  function cfg() {
    return window.TuviSupabaseConfig || null;
  }

  function isConfigured() {
    return !!(cfg()?.configured?.());
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function topicLabel(id) {
    return TOPICS.find((t) => t.id === id)?.label || "Khác";
  }

  function formatTime(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit"
      });
    } catch {
      return "";
    }
  }

  function getFingerprint() {
    try {
      let fp = localStorage.getItem(FP_KEY);
      if (!fp) {
        fp =
          "fp_" +
          Math.random().toString(36).slice(2) +
          "_" +
          Date.now().toString(36);
        localStorage.setItem(FP_KEY, fp);
      }
      return fp;
    } catch {
      return "fp_anon";
    }
  }

  async function hashFp(raw) {
    try {
      const buf = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(raw)
      );
      return [...new Uint8Array(buf)]
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
        .slice(0, 32);
    } catch {
      return String(raw).slice(0, 32);
    }
  }

  function savedNick() {
    try {
      return localStorage.getItem(NICK_KEY) || "";
    } catch {
      return "";
    }
  }

  function saveNick(nick) {
    try {
      localStorage.setItem(NICK_KEY, nick);
    } catch {
      /* ignore */
    }
  }

  function loadMyMsgIds() {
    try {
      const raw = JSON.parse(localStorage.getItem(MY_MSG_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  }

  function rememberMyMsg(id) {
    if (!id) return;
    const list = loadMyMsgIds();
    if (list.includes(id)) return;
    list.push(id);
    while (list.length > 200) list.shift();
    try {
      localStorage.setItem(MY_MSG_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  }

  function isMyMsg(id, row) {
    if (row?.user_id && authUser?.id && row.user_id === authUser.id) {
      return true;
    }
    return loadMyMsgIds().includes(id);
  }

  function forgetMyMsg(id) {
    const next = loadMyMsgIds().filter((x) => x !== id);
    try {
      localStorage.setItem(MY_MSG_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  function loadSupabaseUmd() {
    return new Promise((resolve, reject) => {
      if (window.supabase?.createClient) {
        resolve(window.supabase);
        return;
      }
      const existing = document.querySelector(
        'script[data-tuvi-supabase="1"]'
      );
      if (existing) {
        existing.addEventListener("load", () =>
          window.supabase
            ? resolve(window.supabase)
            : reject(new Error("Supabase SDK lỗi"))
        );
        existing.addEventListener("error", () =>
          reject(new Error("Không tải được Supabase SDK"))
        );
        return;
      }
      const s = document.createElement("script");
      s.src =
        "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.93.3/dist/umd/supabase.min.js";
      s.async = true;
      s.dataset.tuviSupabase = "1";
      s.onload = () =>
        window.supabase
          ? resolve(window.supabase)
          : reject(new Error("Supabase SDK lỗi"));
      s.onerror = () =>
        reject(new Error("Không tải được Supabase SDK"));
      document.head.appendChild(s);
    });
  }

  let clientGate = null;

  async function getClient() {
    if (client) return client;
    if (!isConfigured()) return null;
    if (!clientGate) {
      clientGate = openClient().catch((err) => {
        clientGate = null;
        client = null;
        throw err;
      });
    }
    return clientGate;
  }

  async function db() {
    const sb = await getClient();
    if (!sb) {
      throw new Error("Cộng đồng chưa kết nối. Kiểm tra mạng rồi tải lại trang.");
    }
    return sb;
  }

  async function openClient() {
    const sb = await loadSupabaseUmd();
    if (!sb || typeof sb.createClient !== "function") {
      throw new Error("Không tải được thư viện cộng đồng.");
    }
    const c = cfg();
    client = sb.createClient(c.url, c.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: window.localStorage,
        storageKey: "tuvi-auth"
      }
    });
    bindAuthListener(client);
    try {
      const saved = localStorage.getItem(ROOM_KEY);
      if (saved) activeRoomId = saved;
    } catch {
      /* ignore */
    }
    try {
      const { data } = await client.auth.getSession();
      authUser = data?.session?.user || null;
    } catch {
      authUser = null;
    }
    authReady = true;
    if (authUser) {
      queueMicrotask(() => {
        ensureProfile(client).catch(() => {});
        loadMyRooms().catch(() => {});
      });
    }
    return client;
  }

  function bindAuthListener(sb) {
    if (authListenerBound || !sb) return;
    authListenerBound = true;
    sb.auth.onAuthStateChange((event, session) => {
      authUser = session?.user || null;
      // Quan trọng: không await trực tiếp trong callback — dễ deadlock Supabase Auth
      queueMicrotask(() => {
        onAuthChanged(event, session).catch((err) => {
          console.warn("[tuvi-auth]", err);
        });
      });
    });
  }

  async function onAuthChanged(event, session) {
    authUser = session?.user || null;
    if (authUser) {
      try {
        await ensureProfile(client || (await getClient()));
      } catch {
        /* ignore profile errors — không chặn forum/chat */
      }
      try {
        await loadMyRooms();
      } catch {
        /* ignore */
      }
    } else {
      authNick = "";
      myRooms = [];
      if (activeRoomId !== PUBLIC_ROOM_ID) {
        saveActiveRoom(PUBLIC_ROOM_ID);
      }
    }
    paintAuthChrome();
    paintRoomBar();
    syncCloudActions();
    if (authUser) askNotificationPermission();

    if (
      (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") &&
      document.getElementById("cdRailBody")
    ) {
      try {
        if (mainTab === "chat") await showChat();
        else if (mainTab === "forum" && forumView === "feed") await showForumFeed();
      } catch (err) {
        console.warn("[tuvi-auth-refresh]", err);
      }
    }
  }

  async function refreshAuthState(sb) {
    try {
      const { data } = await sb.auth.getSession();
      authUser = data?.session?.user || null;
    } catch {
      authUser = null;
    }
    authReady = true;
  }

  function saveActiveRoom(id) {
    activeRoomId = id || PUBLIC_ROOM_ID;
    try {
      localStorage.setItem(ROOM_KEY, activeRoomId);
    } catch {
      /* ignore */
    }
  }

  async function ensureProfile(sb) {
    if (!authUser || !sb) return;
    try {
      const nickGuess = (
        savedNick() ||
        String(authUser.user_metadata?.nickname || "").trim() ||
        String(authUser.email || "").split("@")[0] ||
        "Bạn"
      ).slice(0, 24);
      const { data, error: selErr } = await sb
        .from("profiles")
        .select("nickname")
        .eq("id", authUser.id)
        .maybeSingle();
      if (!selErr && data?.nickname) {
        authNick = data.nickname;
        saveNick(authNick);
        return;
      }
      const { error } = await sb.from("profiles").upsert({
        id: authUser.id,
        nickname: nickGuess,
        updated_at: new Date().toISOString()
      });
      if (!error) {
        authNick = nickGuess;
        saveNick(authNick);
      } else {
        authNick = nickGuess;
        saveNick(authNick);
      }
    } catch {
      const fallback = (
        savedNick() ||
        String(authUser.email || "").split("@")[0] ||
        "Bạn"
      ).slice(0, 24);
      authNick = fallback;
    }
  }

  async function loadMyRooms() {
    if (!roomsEnabled || !authUser) {
      myRooms = [];
      return;
    }
    try {
      const sb = await db();
      const { data, error } = await sb
        .from("chat_rooms")
        .select("id, name, kind, invite_code, created_by")
        .eq("kind", "private")
        .order("created_at", { ascending: false });
      if (error) {
        if (/chat_rooms|schema cache|does not exist/i.test(error.message || "")) {
          roomsEnabled = false;
        }
        myRooms = [];
        return;
      }
      myRooms = data || [];
      if (
        activeRoomId !== PUBLIC_ROOM_ID &&
        !myRooms.some((r) => r.id === activeRoomId)
      ) {
        saveActiveRoom(PUBLIC_ROOM_ID);
      }
    } catch {
      myRooms = [];
    }
  }

  function currentRoomMeta() {
    if (activeRoomId === PUBLIC_ROOM_ID || !activeRoomId) {
      return { id: PUBLIC_ROOM_ID, name: "Phòng chung", kind: "public" };
    }
    return (
      myRooms.find((r) => r.id === activeRoomId) || {
        id: activeRoomId,
        name: "Nhóm riêng",
        kind: "private"
      }
    );
  }

  function isPrivateRoom() {
    return currentRoomMeta().kind === "private";
  }

  function publicUrl(path) {
    const c = cfg();
    if (!c?.url || !path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return (
      c.url.replace(/\/$/, "") +
      "/storage/v1/object/public/" +
      (c.bucket || "chart-shares") +
      "/" +
      String(path).replace(/^\//, "")
    );
  }

  function railInner() {
    return document.getElementById("communityRailInner");
  }

  function setupHtml() {
    return `
      <div class="cd-rail-head">
        <h2>Cộng đồng</h2>
      </div>
      <div class="cd-setup">
        <p><b>Chưa kết nối Supabase.</b></p>
        <p>Chạy SQL + dán key vào <code>supabase-config.js</code>. Xem <code>docs/forum-setup.md</code>.</p>
      </div>
    `;
  }

  function shellHtml() {
    return `
      <div class="cd-rail-head">
        <h2>Cộng đồng</h2>
        <div id="cdAuthMount" class="cd-auth-mount">${authChromeHtml(false)}</div>
        <div class="cd-main-tabs" role="tablist">
          <button type="button" class="cd-main-tab${mainTab === "forum" ? " is-active" : ""}" data-cd-main="forum" role="tab">Forum</button>
          <button type="button" class="cd-main-tab${mainTab === "chat" ? " is-active" : ""}" data-cd-main="chat" role="tab">Chat</button>
        </div>
      </div>
      <div class="cd-rail-body" id="cdRailBody"></div>
    `;
  }

  // Tạm tắt email OTP — bật lại = true khi có domain/SMTP ổn
  const EMAIL_OTP_ENABLED = false;

  function authChromeHtml(expanded) {
    if (authUser) {
      const label = authNick || authUser.email || "Đã đăng nhập";
      return `
        <div class="cd-auth-bar is-in">
          <span class="cd-auth-user" title="${esc(authUser.email || "")}">👤 ${esc(label)}</span>
          <button type="button" class="cd-btn" data-auth="signout">Đăng xuất</button>
        </div>`;
    }
    const emailBlock = EMAIL_OTP_ENABLED
      ? `
          <div class="cd-auth-or"><span>hoặc email</span></div>
          <div class="cd-auth-step" data-auth="step-email">
            <input type="email" data-auth="email" placeholder="Email của bạn" autocomplete="email">
            <button type="button" class="cd-btn cd-btn--primary" data-auth="send">Gửi mã 6 số</button>
          </div>
          <div class="cd-auth-step" data-auth="step-otp" hidden>
            <p class="cd-hint">Nhập <b>mã 6 số</b> trong email (không phải link).</p>
            <input type="text" data-auth="otp" maxlength="6" placeholder="______" inputmode="numeric" autocomplete="one-time-code" aria-label="Mã OTP 6 số">
            <button type="button" class="cd-btn cd-btn--primary" data-auth="verify">Xác nhận</button>
            <button type="button" class="cd-auth-link" data-auth="resend">Gửi lại mã</button>
          </div>`
      : "";
    return `
      <div class="cd-auth-bar">
        ${
          expanded
            ? ""
            : `<button type="button" class="cd-auth-link" data-auth="open">Đăng nhập để tạo nhóm riêng</button>`
        }
        <div class="cd-auth-form" data-auth="form" ${expanded ? "" : "hidden"}>
          <button type="button" class="cd-btn cd-btn--google" data-auth="google">
            <span class="cd-google-mark" aria-hidden="true">G</span>
            Đăng nhập bằng Google
          </button>
          ${emailBlock}
          <p class="cd-status" data-auth="status" hidden></p>
        </div>
      </div>`;
  }

  function paintAuthInto(mount, expanded) {
    if (!mount) return;
    if (
      expanded &&
      window.TuviNet &&
      !window.TuviNet.isOnline()
    ) {
      mount.innerHTML = `<p class="home-auth-offline">Đăng nhập cần có mạng.</p>`;
      return;
    }
    mount.innerHTML = authChromeHtml(expanded);
    bindAuthChrome(mount);
  }

  function paintAuthChrome() {
    const title = document.getElementById("homeAuthTitle");
    if (title) title.textContent = authUser ? "Tài khoản" : "Đăng nhập";
    paintAuthInto(document.getElementById("cdAuthMount"), false);
    paintAuthInto(document.getElementById("homeAuthMount"), true);
  }

  function openAuthPrompt() {
    const onHome = document.body.classList.contains("is-home");
    const root = onHome
      ? document.getElementById("homeAuthMount")
      : document.getElementById("cdAuthMount");
    const form = root?.querySelector("[data-auth=form]");
    if (form) form.hidden = false;
    root?.querySelector("[data-auth=email]")?.focus();
  }

  function roomBarHtml() {
    if (!roomsEnabled) return "";
    const room = currentRoomMeta();
    const opts = [
      `<option value="${PUBLIC_ROOM_ID}"${activeRoomId === PUBLIC_ROOM_ID ? " selected" : ""}>🌐 Phòng chung</option>`,
      ...myRooms.map(
        (r) =>
          `<option value="${esc(r.id)}"${activeRoomId === r.id ? " selected" : ""}>🔒 ${esc(r.name)}</option>`
      )
    ].join("");
    const invite =
      room.kind === "private" && room.invite_code
        ? `<button type="button" class="cd-auth-link" id="cdRoomCopyCode" title="Copy mã mời">Mã: ${esc(room.invite_code)}</button>`
        : "";
    const canDelete =
      room.kind === "private" &&
      authUser &&
      room.created_by === authUser.id;
    const delBtn = canDelete
      ? `<button type="button" class="cd-btn cd-btn--danger" id="cdRoomDelete" title="Xóa nhóm">🗑</button>`
      : "";
    return `
      <div class="cd-room-bar" id="cdRoomBar">
        <select id="cdRoomSelect" aria-label="Chọn phòng chat">${opts}</select>
        <div class="cd-room-actions">
          <button type="button" class="cd-btn" id="cdRoomCreate" title="Tạo nhóm riêng">＋</button>
          <button type="button" class="cd-btn" id="cdRoomJoin" title="Vào bằng mã">🔑</button>
          ${delBtn}
          ${invite}
        </div>
      </div>`;
  }

  function paintRoomBar() {
    const host = document.getElementById("cdRoomBarHost");
    if (!host) return;
    host.innerHTML = roomBarHtml();
    bindRoomBar();
  }

  function bindAuthChrome(root) {
    if (!root) return;
    root.querySelector("[data-auth=open]")?.addEventListener("click", () => {
      const form = root.querySelector("[data-auth=form]");
      if (form) form.hidden = !form.hidden;
    });
    root.querySelector("[data-auth=signout]")?.addEventListener("click", () => {
      doSignOut();
    });
    root.querySelector("[data-auth=google]")?.addEventListener("click", () =>
      signInWithGoogle(root)
    );
    root.querySelector("[data-auth=send]")?.addEventListener("click", () =>
      sendAuthCode(root)
    );
    root.querySelector("[data-auth=resend]")?.addEventListener("click", () =>
      sendAuthCode(root)
    );
    root.querySelector("[data-auth=verify]")?.addEventListener("click", () =>
      verifyAuthCode(root)
    );
    root.querySelector("[data-auth=otp]")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") verifyAuthCode(root);
    });
  }

  function authRedirectTo() {
    const path = window.location.pathname || "/";
    return `${window.location.origin}${path}`;
  }

  async function signInWithGoogle(root) {
    const status = root?.querySelector("[data-auth=status]");
    const btn = root?.querySelector("[data-auth=google]");
    if (btn) btn.disabled = true;
    try {
      const sb = await db();
      setStatus(status, "Đang mở Google…", false);
      const { data, error } = await sb.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: authRedirectTo(),
          queryParams: {
            prompt: "select_account"
          }
        }
      });
      if (error) throw error;
      if (data?.url && typeof window !== "undefined") {
        // Một số bản UMD không tự redirect — ép chuyển trang
        window.location.assign(data.url);
      }
    } catch (err) {
      if (btn) btn.disabled = false;
      const raw = String(err?.message || err || "");
      const low = raw.toLowerCase();
      let msg = raw;
      if (
        low.includes("provider is not enabled") ||
        low.includes("unsupported provider") ||
        low.includes("validation_failed")
      ) {
        msg =
          "Google chưa bật. Supabase → Authentication → Providers → Google → dán Client ID/Secret.";
      }
      setStatus(status, msg || "Không mở được Google đăng nhập.", true);
    }
  }

  async function doSignOut() {
    const statusHint = document.querySelector("[data-auth=status]");
    try {
      const sb = await db();
      if (sb) {
        const { error } = await sb.auth.signOut({ scope: "local" });
        if (error) {
          await sb.auth.signOut({ scope: "global" });
        }
      }
    } catch (err) {
      console.warn("[tuvi-signout]", err);
    }
    try {
      localStorage.removeItem("tuvi-auth");
      // dọn key supabase cũ nếu còn
      Object.keys(localStorage)
        .filter((k) => /supabase|sb-|auth-token/i.test(k))
        .forEach((k) => {
          try {
            localStorage.removeItem(k);
          } catch {
            /* ignore */
          }
        });
    } catch {
      /* ignore */
    }
    authUser = null;
    authNick = "";
    myRooms = [];
    saveActiveRoom(PUBLIC_ROOM_ID);
    paintAuthChrome();
    try {
      if (mainTab === "chat") await showChat();
      else await showForumFeed();
    } catch {
      /* ignore */
    }
    if (statusHint) setStatus(statusHint, "Đã đăng xuất.", false);
  }

  function showAuthOtpStep(root) {
    const stepEmail = root?.querySelector("[data-auth=step-email]");
    const stepOtp = root?.querySelector("[data-auth=step-otp]");
    if (stepEmail) stepEmail.hidden = true;
    if (stepOtp) stepOtp.hidden = false;
    root?.querySelector("[data-auth=otp]")?.focus();
  }

  async function sendAuthCode(root) {
    const email = String(root?.querySelector("[data-auth=email]")?.value || "")
      .trim()
      .toLowerCase();
    const status = root?.querySelector("[data-auth=status]");
    if (!email || !email.includes("@")) {
      setStatus(status, "Nhập email hợp lệ.", true);
      return;
    }
    try {
      const sb = await db();
      const { error } = await sb.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: window.location.origin
        }
      });
      if (error) throw error;
      showAuthOtpStep(root);
      setStatus(
        status,
        "Đã gửi mã 6 số. Mở email → copy mã vào ô dưới (template Magic Link phải có {{ .Token }}).",
        false
      );
    } catch (err) {
      const raw = String(err?.message || err || "");
      const low = raw.toLowerCase();
      let msg = raw;
      if (
        low.includes("error sending") ||
        low.includes("magic link") ||
        low.includes("email rate") ||
        low.includes("smtp")
      ) {
        msg =
          "Không gửi được email mã đăng nhập. Kiểm tra Supabase → Authentication → Emails/SMTP (nên gắn Resend). Mail mặc định của Supabase hay bị chặn hoặc hết hạn mức.";
      }
      setStatus(status, msg, true);
    }
  }

  async function verifyAuthCode(root) {
    const email = String(root?.querySelector("[data-auth=email]")?.value || "")
      .trim()
      .toLowerCase();
    const token = String(root?.querySelector("[data-auth=otp]")?.value || "")
      .trim()
      .replace(/\s+/g, "");
    const status = root?.querySelector("[data-auth=status]");
    if (!/^\d{6}$/.test(token)) {
      setStatus(status, "Mã phải gồm đúng 6 chữ số.", true);
      return;
    }
    try {
      const sb = await db();
      const { data, error } = await sb.auth.verifyOtp({
        email,
        token,
        type: "email"
      });
      if (error) throw error;
      authUser = data?.user || data?.session?.user || null;
      if (authUser) {
        try {
          await ensureProfile(sb);
          await loadMyRooms();
        } catch {
          /* ignore */
        }
      }
      paintAuthChrome();
      setStatus(status, "Đăng nhập thành công.", false);
      if (mainTab === "chat") await showChat();
      else await showForumFeed();
    } catch (err) {
      setStatus(status, err.message || String(err), true);
    }
  }

  function bindRoomBar() {
    document.getElementById("cdRoomSelect")?.addEventListener("change", async (e) => {
      const id = e.target.value;
      if (id !== PUBLIC_ROOM_ID && !authUser) {
        window.alert("Nhóm riêng cần đăng nhập.");
        e.target.value = PUBLIC_ROOM_ID;
        return;
      }
      saveActiveRoom(id);
      await showChat();
    });
    document.getElementById("cdRoomCreate")?.addEventListener("click", () =>
      createPrivateRoom()
    );
    document.getElementById("cdRoomJoin")?.addEventListener("click", () =>
      joinPrivateRoom()
    );
    document.getElementById("cdRoomDelete")?.addEventListener("click", () =>
      deletePrivateRoom()
    );
    document.getElementById("cdRoomCopyCode")?.addEventListener("click", async () => {
      const room = currentRoomMeta();
      if (!room.invite_code) return;
      try {
        await navigator.clipboard.writeText(room.invite_code);
        window.alert("Đã copy mã mời: " + room.invite_code);
      } catch {
        window.prompt("Mã mời:", room.invite_code);
      }
    });
  }

  async function deletePrivateRoom() {
    const room = currentRoomMeta();
    if (!authUser || room.kind !== "private") return;
    if (room.created_by && room.created_by !== authUser.id) {
      window.alert("Chỉ chủ nhóm mới xóa được.");
      return;
    }
    if (
      !window.confirm(
        `Xóa nhóm “${room.name}”? Toàn bộ tin trong nhóm sẽ mất.`
      )
    ) {
      return;
    }
    try {
      const sb = await db();
      const { error } = await sb.rpc("delete_private_chat_room", {
        p_room_id: room.id
      });
      if (error) throw error;
      saveActiveRoom(PUBLIC_ROOM_ID);
      await loadMyRooms();
      window.alert("Đã xóa nhóm.");
      await showChat();
    } catch (err) {
      window.alert(
        "Xóa nhóm lỗi: " +
          (err.message || err) +
          "\nChạy docs/supabase-forum-v6-delete-room-saved-charts.sql nếu chưa."
      );
    }
  }

  async function createPrivateRoom() {
    if (!authUser) {
      window.alert("Đăng nhập trước khi tạo nhóm riêng.");
      openAuthPrompt();
      return;
    }
    const name = window.prompt("Tên nhóm riêng:", "Nhóm tử vi");
    if (!name || !String(name).trim()) return;
    try {
      const sb = await db();
      const { data, error } = await sb.rpc("create_private_chat_room", {
        p_name: String(name).trim().slice(0, 40)
      });
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row?.id) throw new Error("Không tạo được nhóm");
      await loadMyRooms();
      saveActiveRoom(row.id);
      window.alert(
        `Đã tạo nhóm “${row.name}”.\nMã mời: ${row.invite_code}\nGửi mã này cho bạn bè để họ vào.`
      );
      await showChat();
    } catch (err) {
      window.alert(
        "Tạo nhóm lỗi: " +
          (err.message || err) +
          "\nChạy docs/supabase-forum-v5-auth-rooms.sql nếu chưa."
      );
    }
  }

  async function joinPrivateRoom() {
    if (!authUser) {
      window.alert("Đăng nhập trước khi vào nhóm riêng.");
      openAuthPrompt();
      return;
    }
    const code = window.prompt("Nhập mã mời nhóm:");
    if (!code || !String(code).trim()) return;
    try {
      const sb = await db();
      const { data, error } = await sb.rpc("join_chat_room", {
        p_code: String(code).trim()
      });
      if (error) throw error;
      const rid = data;
      await loadMyRooms();
      saveActiveRoom(rid);
      window.alert("Đã vào nhóm.");
      await showChat();
    } catch (err) {
      window.alert("Vào nhóm lỗi: " + (err.message || err));
    }
  }

  function setStatus(el, text, isError) {
    if (!el) return;
    el.hidden = !text;
    el.textContent = text || "";
    el.classList.toggle("is-error", !!isError);
  }

  /* ---------- Forum data ---------- */

  async function fetchPosts() {
    const sb = await db();
    let q = sb
      .from("posts")
      .select("id, nickname, title, body, topic, image_paths, created_at")
      .eq("is_hidden", false)
      .order("created_at", { ascending: false })
      .limit(40);
    if (activeTopic) q = q.eq("topic", activeTopic);
    const { data, error } = await q;
    if (error) throw error;
    return data || [];
  }

  async function fetchLikeStats(postIds) {
    if (!postIds.length) return { counts: {}, mine: {} };
    const sb = await db();
    const fp = await hashFp(getFingerprint());
    const { data, error } = await sb
      .from("post_likes")
      .select("post_id, fp_hash")
      .in("post_id", postIds);
    if (error) {
      return { counts: {}, mine: {}, likeError: error.message };
    }
    const counts = {};
    const mine = {};
    (data || []).forEach((row) => {
      counts[row.post_id] = (counts[row.post_id] || 0) + 1;
      if (row.fp_hash === fp) mine[row.post_id] = true;
    });
    return { counts, mine };
  }

  async function fetchPost(id) {
    const sb = await db();
    const { data, error } = await sb
      .from("posts")
      .select("id, nickname, title, body, topic, image_paths, created_at")
      .eq("id", id)
      .eq("is_hidden", false)
      .maybeSingle();
    if (error) throw error;
    return data;
  }

  async function fetchComments(postId) {
    const sb = await db();
    const { data, error } = await sb
      .from("comments")
      .select("id, nickname, body, created_at")
      .eq("post_id", postId)
      .eq("is_hidden", false)
      .order("created_at", { ascending: true })
      .limit(100);
    if (error) throw error;
    return data || [];
  }

  async function uploadImages(files) {
    if (!files.length) return [];
    const sb = await db();
    const bucket = cfg().bucket || "chart-shares";
    const paths = [];
    for (const file of files) {
      const ext = (file.name.split(".").pop() || "png")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
      const path = `uploads/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext || "png"}`;
      const { error } = await sb.storage.from(bucket).upload(path, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type || "image/png"
      });
      if (error) throw error;
      paths.push(path);
    }
    return paths;
  }

  async function createPost(payload) {
    const sb = await db();
    const fp_hash = await hashFp(getFingerprint());
    const { data, error } = await sb
      .from("posts")
      .insert({
        nickname: payload.nickname,
        title: payload.title,
        body: payload.body,
        topic: payload.topic,
        image_paths: payload.image_paths,
        fp_hash
      })
      .select("id")
      .single();
    if (error) throw error;
    return data;
  }

  async function createComment(postId, nickname, body) {
    const sb = await db();
    const fp_hash = await hashFp(getFingerprint());
    const { error } = await sb.from("comments").insert({
      post_id: postId,
      nickname,
      body,
      fp_hash
    });
    if (error) throw error;
  }

  async function toggleLike(postId) {
    const sb = await db();
    const fp_hash = await hashFp(getFingerprint());
    const { data: existing } = await sb
      .from("post_likes")
      .select("id")
      .eq("post_id", postId)
      .eq("fp_hash", fp_hash)
      .maybeSingle();
    if (existing?.id) {
      const { error } = await sb
        .from("post_likes")
        .delete()
        .eq("id", existing.id);
      if (error) throw error;
      return false;
    }
    const { error } = await sb.from("post_likes").insert({
      post_id: postId,
      fp_hash
    });
    if (error) throw error;
    return true;
  }

  async function sharePost(post) {
    const url =
      location.origin +
      location.pathname +
      "?cd_post=" +
      encodeURIComponent(post.id);
    const title = post.title || "Bài trên Lá Số Tử Vi";
    try {
      if (navigator.share) {
        await navigator.share({ title, url, text: title });
        return;
      }
    } catch {
      /* fall through */
    }
    try {
      await navigator.clipboard.writeText(url);
      window.alert("Đã copy link bài viết.");
    } catch {
      window.prompt("Copy link:", url);
    }
  }

  /* ---------- Chat data ---------- */

  async function fetchChat(limit = 60) {
    const sb = await db();
    let q = sb
      .from("chat_messages")
      .select("id, nickname, body, kind, created_at, pinned_at, room_id, user_id")
      .eq("is_hidden", false)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (roomsEnabled) {
      q = q.eq("room_id", activeRoomId || PUBLIC_ROOM_ID);
    }
    const { data, error } = await q;
    if (error) {
      if (/room_id|schema cache/i.test(error.message || "")) {
        roomsEnabled = false;
        const retry = await sb
          .from("chat_messages")
          .select("id, nickname, body, kind, created_at, pinned_at")
          .eq("is_hidden", false)
          .order("created_at", { ascending: false })
          .limit(limit);
        if (retry.error) throw retry.error;
        return (retry.data || []).reverse();
      }
      throw error;
    }
    return (data || []).reverse();
  }

  function pinnedMessages() {
    return chatCache
      .filter((m) => m.pinned_at)
      .sort(
        (a, b) =>
          new Date(b.pinned_at).getTime() - new Date(a.pinned_at).getTime()
      )
      .slice(0, CHAT_PIN_LIMIT);
  }

  async function sendChat({ nickname, body, kind }) {
    if (isPrivateRoom() && !authUser) {
      throw new Error("Nhóm riêng cần đăng nhập.");
    }
    const now = Date.now();
    if (now - lastChatSendAt < CHAT_SEND_GAP_MS) {
      throw new Error("Gửi chậm thôi — chờ ~2 giây giữa mỗi tin.");
    }
    lastChatSendAt = now;
    const sb = await db();
    const fp_hash = await hashFp(getFingerprint());
    const payload = {
      nickname,
      body,
      kind: kind || "text",
      fp_hash
    };
    if (roomsEnabled) {
      payload.room_id = activeRoomId || PUBLIC_ROOM_ID;
      if (authUser) payload.user_id = authUser.id;
    }
    const { data, error } = await sb
      .from("chat_messages")
      .insert(payload)
      .select("id, nickname, body, kind, created_at, pinned_at, room_id, user_id")
      .single();
    if (error) {
      if (/room_id|user_id|schema cache/i.test(error.message || "")) {
        roomsEnabled = false;
        const retry = await sb
          .from("chat_messages")
          .insert({
            nickname,
            body,
            kind: kind || "text",
            fp_hash
          })
          .select("id, nickname, body, kind, created_at, pinned_at")
          .single();
        if (retry.error) throw retry.error;
        rememberMyMsg(retry.data.id);
        return retry.data;
      }
      throw error;
    }
    rememberMyMsg(data.id);
    return data;
  }

  async function uploadChatImage(file) {
    const sb = await db();
    const bucket = cfg().bucket || "chart-shares";
    const ext = (file.name.split(".").pop() || "png")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    const path = `uploads/chat-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext || "png"}`;
    const { error } = await sb.storage.from(bucket).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || "image/png"
    });
    if (error) throw error;
    return path;
  }

  async function togglePinChat(id) {
    const sb = await db();
    const current = chatCache.find((m) => m.id === id);
    if (!current) throw new Error("Không tìm thấy tin");
    if (current.pinned_at) {
      const { data, error } = await sb
        .from("chat_messages")
        .update({ pinned_at: null })
        .eq("id", id)
        .select("id, nickname, body, kind, created_at, pinned_at")
        .single();
      if (error) throw error;
      mergeChatRow(data);
      return data;
    }
    const pinnedCount = chatCache.filter((m) => m.pinned_at).length;
    if (pinnedCount >= CHAT_PIN_LIMIT) {
      throw new Error(`Chỉ ghim tối đa ${CHAT_PIN_LIMIT} tin.`);
    }
    const { data, error } = await sb
      .from("chat_messages")
      .update({ pinned_at: new Date().toISOString() })
      .eq("id", id)
      .select("id, nickname, body, kind, created_at, pinned_at")
      .single();
    if (error) throw error;
    mergeChatRow(data);
    return data;
  }

  function mergeChatRow(row) {
    if (!row?.id) return;
    const i = chatCache.findIndex((m) => m.id === row.id);
    if (i >= 0) chatCache[i] = { ...chatCache[i], ...row };
    else chatCache.push(row);
    refreshPinnedStrip();
    const el = document.querySelector(
      `#cdChatList [data-msg-id="${CSS.escape(row.id)}"]`
    );
    if (el) {
      el.outerHTML = chatBubbleHtml(row);
      bindChatMsgActions(document.getElementById("cdChatList"));
    }
  }

  async function recallChat(id) {
    const sb = await db();
    const { error } = await sb
      .from("chat_messages")
      .delete()
      .eq("id", id);
    if (error) throw error;
    forgetMyMsg(id);
    markBubbleRecalled(id);
    chatCache = chatCache.filter((m) => m.id !== id);
    refreshPinnedStrip();
  }

  function stopChatRealtime() {
    if (chatChannel && client) {
      try {
        client.removeChannel(chatChannel);
      } catch {
        /* ignore */
      }
    }
    chatChannel = null;
  }

  async function startChatRealtime() {
    stopChatRealtime();
    const sb = await db();
    if (!sb) return;
    const roomId = activeRoomId || PUBLIC_ROOM_ID;
    const filter = roomsEnabled ? `room_id=eq.${roomId}` : undefined;
    chatChannel = sb
      .channel(`tuvi-chat-${roomId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          ...(filter ? { filter } : {})
        },
        (payload) => {
          const row = payload.new;
          if (!row || row.is_hidden) return;
          if (
            roomsEnabled &&
            row.room_id &&
            row.room_id !== (activeRoomId || PUBLIC_ROOM_ID)
          ) {
            return;
          }
          if (chatCache.some((m) => m.id === row.id)) return;
          chatCache.push(row);
          appendChatBubble(row, true);
          refreshPinnedStrip();
          noteIncomingChat(row);
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "chat_messages"
        },
        (payload) => {
          const row = payload.new;
          if (!row) return;
          if (row.is_hidden) {
            markBubbleRecalled(row.id);
            chatCache = chatCache.filter((m) => m.id !== row.id);
            refreshPinnedStrip();
            return;
          }
          mergeChatRow(row);
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "chat_messages"
        },
        (payload) => {
          const id = payload.old?.id;
          if (!id) return;
          markBubbleRecalled(id);
          chatCache = chatCache.filter((m) => m.id !== id);
          refreshPinnedStrip();
        }
      )
      .subscribe();
  }

  /* ---------- Forum UI ---------- */

  function renderFeedList(posts, likeStats) {
    if (!posts.length) {
      return `<p class="cd-empty">Chưa có bài. Bấm Đăng bài để mở topic.</p>`;
    }
    const { counts = {}, mine = {} } = likeStats || {};
    return `
      <div class="cd-feed">
        ${posts
          .map((p) => {
            const imgs = Array.isArray(p.image_paths) ? p.image_paths : [];
            const liked = !!mine[p.id];
            const likeN = counts[p.id] || 0;
            return `
              <article class="cd-card" data-post-id="${esc(p.id)}">
                <button type="button" class="cd-card-hit" data-open-post="${esc(p.id)}">
                  <div class="cd-meta">
                    <span class="cd-chip">${esc(topicLabel(p.topic))}</span>
                    <span class="cd-nick">${esc(p.nickname)}</span>
                    <span class="cd-time">${esc(formatTime(p.created_at))}</span>
                  </div>
                  <h3 class="cd-title">${esc(p.title)}</h3>
                  <p class="cd-excerpt">${esc((p.body || "").slice(0, 120))}${(p.body || "").length > 120 ? "…" : ""}</p>
                  ${
                    imgs.length
                      ? `<div class="cd-thumbs">${imgs
                          .slice(0, 3)
                          .map(
                            (path) =>
                              `<img src="${esc(publicUrl(path))}" alt="" loading="lazy">`
                          )
                          .join("")}</div>`
                      : ""
                  }
                </button>
                <div class="cd-actions">
                  <button type="button" class="cd-action${liked ? " is-on" : ""}" data-like="${esc(p.id)}" aria-pressed="${liked}">♥ ${likeN}</button>
                  <button type="button" class="cd-action" data-open-post="${esc(p.id)}">💬</button>
                  <button type="button" class="cd-action" data-share="${esc(p.id)}">↗</button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function composeHtml() {
    const nick = savedNick();
    return `
      <div class="cd-compose">
        <div class="cd-subhead">
          <button type="button" class="cd-btn" data-cd-back>← Feed</button>
          <strong>Đăng bài</strong>
        </div>
        <form id="cdComposeForm" class="cd-form">
          <label>Biệt danh<input name="nickname" maxlength="24" required value="${esc(nick)}"></label>
          <label>Chủ đề
            <select name="topic" required>
              ${TOPICS.map(
                (t) =>
                  `<option value="${t.id}"${activeTopic === t.id ? " selected" : ""}>${esc(t.label)}</option>`
              ).join("")}
            </select>
          </label>
          <label>Tiêu đề<input name="title" maxlength="120" required minlength="3"></label>
          <label>Nội dung<textarea name="body" rows="5" maxlength="8000" required></textarea></label>
          <label class="cd-file-label">Ảnh (≤3, 2MB)
            <input type="file" id="cdImageInput" accept="image/png,image/jpeg,image/webp,image/gif" multiple>
          </label>
          <div id="cdImagePreview" class="cd-preview"></div>
          <button type="submit" class="cd-btn cd-btn--primary" id="cdSubmitPost">Đăng</button>
          <p class="cd-status" id="cdComposeStatus" hidden></p>
        </form>
      </div>
    `;
  }

  function detailHtml(post, comments, likeStats) {
    const imgs = Array.isArray(post.image_paths) ? post.image_paths : [];
    const nick = savedNick();
    const liked = !!(likeStats?.mine || {})[post.id];
    const likeN = (likeStats?.counts || {})[post.id] || 0;
    return `
      <div class="cd-detail">
        <div class="cd-subhead">
          <button type="button" class="cd-btn" data-cd-back>← Feed</button>
          <div class="cd-actions cd-actions--inline">
            <button type="button" class="cd-action${liked ? " is-on" : ""}" data-like="${esc(post.id)}">♥ ${likeN}</button>
            <button type="button" class="cd-action" data-share="${esc(post.id)}">↗ Share</button>
          </div>
        </div>
        <article class="cd-detail-card">
          <div class="cd-meta">
            <span class="cd-chip">${esc(topicLabel(post.topic))}</span>
            <span class="cd-nick">${esc(post.nickname)}</span>
            <span class="cd-time">${esc(formatTime(post.created_at))}</span>
          </div>
          <h3 class="cd-title">${esc(post.title)}</h3>
          <div class="cd-body">${esc(post.body).replace(/\n/g, "<br>")}</div>
          ${
            imgs.length
              ? `<div class="cd-gallery">${imgs
                  .map(
                    (path) =>
                      `<a href="${esc(publicUrl(path))}" target="_blank" rel="noopener"><img src="${esc(publicUrl(path))}" alt=""></a>`
                  )
                  .join("")}</div>`
              : ""
          }
        </article>
        <section class="cd-comments">
          <h4>Bình luận (${comments.length})</h4>
          <div class="cd-comment-list">
            ${
              comments.length
                ? comments
                    .map(
                      (c) => `
                <div class="cd-comment">
                  <div class="cd-meta">
                    <span class="cd-nick">${esc(c.nickname)}</span>
                    <span class="cd-time">${esc(formatTime(c.created_at))}</span>
                  </div>
                  <p>${esc(c.body).replace(/\n/g, "<br>")}</p>
                </div>`
                    )
                    .join("")
                : `<p class="cd-empty">Chưa có bình luận.</p>`
            }
          </div>
          <form id="cdCommentForm" class="cd-form">
            <label>Biệt danh<input name="nickname" maxlength="24" required value="${esc(nick)}"></label>
            <label>Bình luận<textarea name="body" rows="2" maxlength="4000" required></textarea></label>
            <button type="submit" class="cd-btn cd-btn--primary">Gửi</button>
            <p class="cd-status" id="cdCommentStatus" hidden></p>
          </form>
        </section>
      </div>
    `;
  }

  function forumToolbarHtml() {
    return `
      <div class="cd-forum-toolbar">
        <div class="cd-topics">
          <button type="button" class="cd-topic${activeTopic === "" ? " is-active" : ""}" data-cd-topic="">Tất cả</button>
          ${TOPICS.map(
            (t) =>
              `<button type="button" class="cd-topic${activeTopic === t.id ? " is-active" : ""}" data-cd-topic="${t.id}">${esc(t.label)}</button>`
          ).join("")}
        </div>
        <button type="button" class="cd-btn cd-btn--primary" data-cd-new>Đăng bài</button>
      </div>
    `;
  }

  async function showForumFeed() {
    forumView = "feed";
    activePostId = "";
    pendingFiles = [];
    const body = document.getElementById("cdRailBody");
    if (!body) return;
    body.innerHTML =
      forumToolbarHtml() + `<div id="cdForumMain"><p class="cd-loading">Đang tải…</p></div>`;
    bindForumChrome();
    const main = document.getElementById("cdForumMain");
    try {
      const posts = await fetchPosts();
      const likeStats = await fetchLikeStats(posts.map((p) => p.id));
      main.innerHTML = renderFeedList(posts, likeStats);
      bindForumMain(posts);
    } catch (err) {
      main.innerHTML = `<p class="cd-empty is-error">${esc(err.message || err)}</p>
        <p class="cd-hint">Nếu thiếu bảng like/chat: chạy thêm <code>docs/supabase-forum-v2.sql</code></p>`;
    }
  }

  function showForumCompose() {
    forumView = "compose";
    pendingFiles = [];
    const body = document.getElementById("cdRailBody");
    if (!body) return;
    body.innerHTML = composeHtml();
    bindForumMain();
  }

  async function showForumDetail(postId) {
    forumView = "detail";
    activePostId = postId;
    const body = document.getElementById("cdRailBody");
    if (!body) return;
    body.innerHTML = `<p class="cd-loading">Đang tải bài…</p>`;
    try {
      const [post, comments] = await Promise.all([
        fetchPost(postId),
        fetchComments(postId)
      ]);
      if (!post) {
        body.innerHTML = `<p class="cd-empty">Không tìm thấy bài.</p><button type="button" class="cd-btn" data-cd-back>← Feed</button>`;
        bindForumMain();
        return;
      }
      const likeStats = await fetchLikeStats([post.id]);
      body.innerHTML = detailHtml(post, comments, likeStats);
      bindForumMain([post]);
    } catch (err) {
      body.innerHTML = `<p class="cd-empty is-error">${esc(err.message || err)}</p><button type="button" class="cd-btn" data-cd-back>← Feed</button>`;
      bindForumMain();
    }
  }

  function renderImagePreview() {
    const box = document.getElementById("cdImagePreview");
    if (!box) return;
    box.innerHTML = pendingFiles
      .map(
        (f, i) => `
      <div class="cd-preview-item">
        <img src="${URL.createObjectURL(f)}" alt="">
        <button type="button" data-remove-img="${i}">×</button>
      </div>`
      )
      .join("");
  }

  function bindForumChrome() {
    const body = document.getElementById("cdRailBody");
    body?.querySelectorAll("[data-cd-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.dataset.cdTopic || "";
        showForumFeed();
      });
    });
    body
      ?.querySelector("[data-cd-new]")
      ?.addEventListener("click", () => showForumCompose());
  }

  function bindForumMain(postsCache) {
    const body = document.getElementById("cdRailBody");
    if (!body) return;
    const postsById = {};
    (postsCache || []).forEach((p) => {
      postsById[p.id] = p;
    });

    body.querySelectorAll("[data-cd-back]").forEach((btn) => {
      btn.addEventListener("click", () => showForumFeed());
    });

    body.querySelectorAll("[data-open-post]").forEach((btn) => {
      btn.addEventListener("click", () => showForumDetail(btn.dataset.openPost));
    });

    body.querySelectorAll("[data-like]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await toggleLike(btn.dataset.like);
          if (forumView === "detail") showForumDetail(btn.dataset.like);
          else showForumFeed();
        } catch (err) {
          window.alert(
            "Like lỗi: " +
              (err.message || err) +
              "\nChạy docs/supabase-forum-v2.sql nếu chưa."
          );
        }
      });
    });

    body.querySelectorAll("[data-share]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        let post = postsById[btn.dataset.share];
        if (!post) {
          try {
            post = await fetchPost(btn.dataset.share);
          } catch {
            post = { id: btn.dataset.share, title: "Bài cộng đồng" };
          }
        }
        sharePost(post);
      });
    });

    const fileInput = body.querySelector("#cdImageInput");
    fileInput?.addEventListener("change", () => {
      const files = [...(fileInput.files || [])];
      for (const f of files) {
        if (!f.type.startsWith("image/")) continue;
        if (f.size > MAX_IMAGE_BYTES) {
          window.alert(`Ảnh ${f.name} vượt 2MB`);
          continue;
        }
        if (pendingFiles.length >= MAX_IMAGES) break;
        pendingFiles.push(f);
      }
      fileInput.value = "";
      renderImagePreview();
    });

    body.querySelector("#cdImagePreview")?.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-remove-img]");
      if (!btn) return;
      pendingFiles.splice(Number(btn.dataset.removeImg), 1);
      renderImagePreview();
    });

    body.querySelector("#cdComposeForm")?.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const form = ev.currentTarget;
      const status = body.querySelector("#cdComposeStatus");
      const fd = new FormData(form);
      const nickname = String(fd.get("nickname") || "").trim();
      const title = String(fd.get("title") || "").trim();
      const postBody = String(fd.get("body") || "").trim();
      const topic = String(fd.get("topic") || "khac");
      if (nickname.length < 1 || title.length < 3 || !postBody) {
        setStatus(status, "Điền đủ biệt danh, tiêu đề, nội dung.", true);
        return;
      }
      setStatus(status, "Đang đăng…", false);
      try {
        saveNick(nickname);
        const image_paths = await uploadImages(pendingFiles);
        const row = await createPost({
          nickname,
          title,
          body: postBody,
          topic,
          image_paths
        });
        await showForumDetail(row.id);
      } catch (err) {
        setStatus(status, err.message || String(err), true);
      }
    });

    body.querySelector("#cdCommentForm")?.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const form = ev.currentTarget;
      const status = body.querySelector("#cdCommentStatus");
      const fd = new FormData(form);
      const nickname = String(fd.get("nickname") || "").trim();
      const cbody = String(fd.get("body") || "").trim();
      if (!nickname || !cbody || !activePostId) {
        setStatus(status, "Thiếu nội dung.", true);
        return;
      }
      try {
        saveNick(nickname);
        await createComment(activePostId, nickname, cbody);
        await showForumDetail(activePostId);
      } catch (err) {
        setStatus(status, err.message || String(err), true);
      }
    });
  }

  /* ---------- Chat UI ---------- */

  function msgActionsHtml(m) {
    const pinned = !!m.pinned_at;
    const pin = `<button type="button" class="cd-pin${pinned ? " is-on" : ""}" data-pin="${esc(m.id)}" title="${pinned ? "Bỏ ghim" : "Ghim"}">${pinned ? "📌" : "📍"}</button>`;
    const recall = isMyMsg(m.id, m)
      ? `<button type="button" class="cd-recall" data-recall="${esc(m.id)}" title="Thu hồi">Thu hồi</button>`
      : "";
    return `<span class="cd-msg-actions">${pin}${recall}</span>`;
  }

  function chatBubbleHtml(m) {
    const pinClass = m.pinned_at ? " is-pinned" : "";
    const yahoo = YAHOO_ICONS.find((x) => x.id === m.body);
    if (m.kind === "image") {
      const src = publicUrl(m.body);
      return `
        <div class="cd-chat-msg cd-chat-msg--image${pinClass}" data-msg-id="${esc(m.id)}">
          <div class="cd-chat-msg-top">
            <span class="cd-chat-nick">${esc(m.nickname)}</span>
            ${msgActionsHtml(m)}
          </div>
          <a class="cd-chat-image" href="${esc(src)}" target="_blank" rel="noopener">
            <img src="${esc(src)}" alt="Ảnh chat" loading="lazy">
          </a>
          <span class="cd-time">${esc(formatTime(m.created_at))}</span>
        </div>`;
    }
    if (m.kind === "yahoo" || yahoo) {
      const y = yahoo || {
        face: "🙂",
        label: m.body,
        code: ""
      };
      return `
        <div class="cd-chat-msg cd-chat-msg--yahoo${pinClass}" data-msg-id="${esc(m.id)}">
          <div class="cd-chat-msg-top">
            <span class="cd-chat-nick">${esc(m.nickname)}</span>
            ${msgActionsHtml(m)}
          </div>
          <div class="cd-yahoo-card" title="${esc(y.code)}">
            <span class="cd-yahoo-face">${esc(y.face)}</span>
            <span class="cd-yahoo-code">${esc(y.code || y.label)}</span>
          </div>
          <span class="cd-time">${esc(formatTime(m.created_at))}</span>
        </div>`;
    }
    if (m.kind === "meme") {
      const meme = MEMES.find((x) => x.id === m.body) || {
        face: "✨",
        label: m.body
      };
      return `
        <div class="cd-chat-msg cd-chat-msg--meme${pinClass}" data-msg-id="${esc(m.id)}">
          <div class="cd-chat-msg-top">
            <span class="cd-chat-nick">${esc(m.nickname)}</span>
            ${msgActionsHtml(m)}
          </div>
          <div class="cd-meme-card"><span class="cd-meme-face">${esc(meme.face)}</span><span>${esc(meme.label)}</span></div>
          <span class="cd-time">${esc(formatTime(m.created_at))}</span>
        </div>`;
    }
    if (m.kind === "emoji") {
      return `
        <div class="cd-chat-msg cd-chat-msg--emoji${pinClass}" data-msg-id="${esc(m.id)}">
          <div class="cd-chat-msg-top">
            <span class="cd-chat-nick">${esc(m.nickname)}</span>
            ${msgActionsHtml(m)}
          </div>
          <div class="cd-emoji-big">${esc(m.body)}</div>
          <span class="cd-time">${esc(formatTime(m.created_at))}</span>
        </div>`;
    }
    return `
      <div class="cd-chat-msg${pinClass}" data-msg-id="${esc(m.id)}">
        <div class="cd-meta">
          <span class="cd-chat-nick">${esc(m.nickname)}</span>
          <span class="cd-time">${esc(formatTime(m.created_at))}</span>
          ${msgActionsHtml(m)}
        </div>
        <p>${esc(m.body)}</p>
      </div>`;
  }

  function pinnedStripHtml() {
    const pins = pinnedMessages();
    if (!pins.length) {
      return `<div class="cd-pin-strip" id="cdPinStrip" hidden></div>`;
    }
    return `
      <div class="cd-pin-strip" id="cdPinStrip">
        <div class="cd-pin-strip-head">📌 Đã ghim (${pins.length}/${CHAT_PIN_LIMIT})</div>
        ${pins
          .map((m) => {
            let preview = m.body || "";
            if (m.kind === "image") preview = "[Ảnh]";
            else if (m.kind === "emoji") preview = m.body;
            else if (m.kind === "yahoo") {
              const y = YAHOO_ICONS.find((x) => x.id === m.body);
              preview = y ? `${y.face} ${y.code}` : "[Yahoo]";
            } else if (m.kind === "meme") {
              const meme = MEMES.find((x) => x.id === m.body);
              preview = meme ? `${meme.face} ${meme.label}` : "[Meme]";
            } else {
              preview = String(preview).slice(0, 48);
            }
            return `
              <button type="button" class="cd-pin-item" data-jump-msg="${esc(m.id)}">
                <strong>${esc(m.nickname)}</strong>
                <span>${esc(preview)}</span>
              </button>`;
          })
          .join("")}
      </div>`;
  }

  function refreshPinnedStrip() {
    const strip = document.getElementById("cdPinStrip");
    const host = document.getElementById("cdChatPinsHost");
    const html = pinnedStripHtml();
    if (host) {
      host.innerHTML = html;
      bindPinnedStrip(host);
      return;
    }
    if (strip) {
      const wrap = document.createElement("div");
      wrap.innerHTML = html;
      strip.replaceWith(wrap.firstElementChild);
      bindPinnedStrip(document.getElementById("cdChatPinsHost") || document);
    }
  }

  function markBubbleRecalled(id) {
    const el = document.querySelector(
      `#cdChatList [data-msg-id="${CSS.escape(id)}"]`
    );
    if (!el) return;
    el.classList.add("is-recalled");
    el.innerHTML = `<span class="cd-recalled-note">Tin nhắn đã được thu hồi</span>`;
  }

  function appendChatBubble(m, scroll) {
    const list = document.getElementById("cdChatList");
    if (!list) return;
    if (list.querySelector(`[data-msg-id="${CSS.escape(m.id)}"]`)) return;
    const empty = list.querySelector(".cd-empty");
    if (empty) empty.remove();
    list.insertAdjacentHTML("beforeend", chatBubbleHtml(m));
    bindChatMsgActions(list);
    if (scroll) list.scrollTop = list.scrollHeight;
  }

  function bindChatMsgActions(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-recall]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", async () => {
        if (!window.confirm("Thu hồi tin nhắn này?")) return;
        try {
          await recallChat(btn.dataset.recall);
        } catch (err) {
          window.alert(
            "Thu hồi lỗi: " +
              (err.message || err) +
              "\nChạy docs/supabase-forum-v3-recall.sql nếu chưa."
          );
        }
      });
    });

    scope.querySelectorAll("[data-pin]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", async () => {
        try {
          await togglePinChat(btn.dataset.pin);
        } catch (err) {
          window.alert(
            "Ghim lỗi: " +
              (err.message || err) +
              "\nChạy docs/supabase-forum-v4-pin-media.sql nếu chưa."
          );
        }
      });
    });
  }

  function bindPinnedStrip(root) {
    (root || document).querySelectorAll("[data-jump-msg]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const el = document.querySelector(
          `#cdChatList [data-msg-id="${CSS.escape(btn.dataset.jumpMsg)}"]`
        );
        if (!el) return;
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("is-flash");
        setTimeout(() => el.classList.remove("is-flash"), 1200);
      });
    });
  }

  function chatHtml() {
    const nick = authNick || savedNick();
    const room = currentRoomMeta();
    const lockHint =
      room.kind === "private" && !authUser
        ? `<p class="cd-hint">Nhóm riêng — hãy đăng nhập phía trên.</p>`
        : "";
    return `
      <div class="cd-chat">
        <div id="cdRoomBarHost">${roomBarHtml()}</div>
        ${lockHint}
        <div id="cdChatPinsHost">${pinnedStripHtml()}</div>
        <div class="cd-chat-list" id="cdChatList">
          ${
            chatCache.length
              ? chatCache.map(chatBubbleHtml).join("")
              : `<p class="cd-empty">Chưa có tin trong ${esc(room.name)}. Gửi ảnh / Yahoo / emoji / chữ nhé.</p>`
          }
        </div>
        <div class="cd-chat-composer">
          <input type="text" id="cdChatNick" maxlength="24" value="${esc(nick)}" placeholder="Biệt danh" aria-label="Biệt danh" ${authUser ? "readonly" : ""}>
          <div class="cd-chat-row">
            <label class="cd-btn cd-file-btn" title="Gửi ảnh">
              🖼️
              <input type="file" id="cdChatImageInput" accept="image/png,image/jpeg,image/webp,image/gif" hidden>
            </label>
            <button type="button" class="cd-btn" id="cdYahooToggle" title="Yahoo icons">🟣</button>
            <button type="button" class="cd-btn" id="cdEmojiToggle" title="Emoji">😊</button>
            <button type="button" class="cd-btn" id="cdMemeToggle" title="Meme">🎭</button>
            <input type="text" id="cdChatInput" maxlength="500" placeholder="Nhắn gì đó…" autocomplete="off">
            <button type="button" class="cd-btn cd-btn--primary" id="cdChatSend">Gửi</button>
          </div>
          <div class="cd-picker cd-picker--yahoo" id="cdYahooPicker" hidden>
            ${YAHOO_ICONS.map(
              (y) => `
              <button type="button" class="cd-yahoo-pick" data-send-yahoo="${esc(y.id)}" title="${esc(y.code)}">
                <span class="cd-yahoo-face">${esc(y.face)}</span>
                <small>${esc(y.code)}</small>
              </button>`
            ).join("")}
          </div>
          <div class="cd-picker" id="cdEmojiPicker" hidden>
            ${EMOJIS.map(
              (e) =>
                `<button type="button" class="cd-picker-item" data-send-emoji="${esc(e)}">${e}</button>`
            ).join("")}
          </div>
          <div class="cd-picker cd-picker--meme" id="cdMemePicker" hidden>
            ${MEMES.map(
              (m) =>
                `<button type="button" class="cd-meme-pick" data-send-meme="${esc(m.id)}"><span>${esc(m.face)}</span><small>${esc(m.label)}</small></button>`
            ).join("")}
          </div>
          <p class="cd-status" id="cdChatStatus" hidden></p>
        </div>
      </div>
    `;
  }

  async function showChat() {
    const body = document.getElementById("cdRailBody");
    if (!body) return;
    body.innerHTML = `<p class="cd-loading">Đang mở chat…</p>`;
    try {
      await getClient();
      if (authUser) await loadMyRooms();
      chatCache = await fetchChat();
      body.innerHTML = chatHtml();
      bindRoomBar();
      const list = document.getElementById("cdChatList");
      if (list) list.scrollTop = list.scrollHeight;
      bindChat();
      await startChatRealtime();
    } catch (err) {
      body.innerHTML = `<p class="cd-empty is-error">${esc(err.message || err)}</p>
        <p class="cd-hint">Chạy <code>docs/supabase-forum-v2.sql</code> (chat) và <code>docs/supabase-forum-v5-auth-rooms.sql</code> (nhóm riêng) nếu chưa.</p>`;
    }
  }

  async function submitChatText() {
    const nickEl = document.getElementById("cdChatNick");
    const input = document.getElementById("cdChatInput");
    const status = document.getElementById("cdChatStatus");
    const nickname = String(nickEl?.value || "").trim();
    const body = String(input?.value || "").trim();
    if (!nickname || !body) {
      setStatus(status, "Cần biệt danh + nội dung.", true);
      return;
    }
    try {
      saveNick(nickname);
      const row = await sendChat({ nickname, body, kind: "text" });
      if (!chatCache.some((m) => m.id === row.id)) {
        chatCache.push(row);
        appendChatBubble(row, true);
      }
      if (input) input.value = "";
      setStatus(status, "", false);
    } catch (err) {
      setStatus(status, err.message || String(err), true);
    }
  }

  function hidePickers() {
    const yahooPicker = document.getElementById("cdYahooPicker");
    const emojiPicker = document.getElementById("cdEmojiPicker");
    const memePicker = document.getElementById("cdMemePicker");
    if (yahooPicker) yahooPicker.hidden = true;
    if (emojiPicker) emojiPicker.hidden = true;
    if (memePicker) memePicker.hidden = true;
  }

  async function sendPickerMessage(kind, body, closePicker) {
    const nick = String(
      document.getElementById("cdChatNick")?.value || ""
    ).trim();
    if (!nick) {
      window.alert("Nhập biệt danh trước.");
      return;
    }
    saveNick(nick);
    try {
      const row = await sendChat({ nickname: nick, body, kind });
      if (!chatCache.some((m) => m.id === row.id)) {
        chatCache.push(row);
        appendChatBubble(row, true);
      }
      if (closePicker) closePicker.hidden = true;
    } catch (err) {
      window.alert(err.message || err);
    }
  }

  function bindChat() {
    bindChatMsgActions(document.getElementById("cdChatList"));
    bindPinnedStrip(document.getElementById("cdChatPinsHost"));

    document
      .getElementById("cdChatSend")
      ?.addEventListener("click", () => submitChatText());
    document
      .getElementById("cdChatInput")
      ?.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          submitChatText();
        }
      });

    document
      .getElementById("cdChatImageInput")
      ?.addEventListener("change", async (ev) => {
        const input = ev.currentTarget;
        const file = input.files?.[0];
        input.value = "";
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          window.alert("Chỉ gửi ảnh.");
          return;
        }
        if (file.size > MAX_IMAGE_BYTES) {
          window.alert("Ảnh vượt 2MB.");
          return;
        }
        const nick = String(
          document.getElementById("cdChatNick")?.value || ""
        ).trim();
        if (!nick) {
          window.alert("Nhập biệt danh trước.");
          return;
        }
        const status = document.getElementById("cdChatStatus");
        setStatus(status, "Đang gửi ảnh…", false);
        try {
          saveNick(nick);
          const path = await uploadChatImage(file);
          const row = await sendChat({
            nickname: nick,
            body: path,
            kind: "image"
          });
          if (!chatCache.some((m) => m.id === row.id)) {
            chatCache.push(row);
            appendChatBubble(row, true);
          }
          setStatus(status, "", false);
        } catch (err) {
          setStatus(
            status,
            (err.message || String(err)) +
              " — chạy docs/supabase-forum-v4-pin-media.sql nếu chưa.",
            true
          );
        }
      });

    const yahooPicker = document.getElementById("cdYahooPicker");
    const emojiPicker = document.getElementById("cdEmojiPicker");
    const memePicker = document.getElementById("cdMemePicker");

    document.getElementById("cdYahooToggle")?.addEventListener("click", () => {
      const open = yahooPicker?.hidden;
      hidePickers();
      if (yahooPicker) yahooPicker.hidden = !open;
    });

    document.getElementById("cdEmojiToggle")?.addEventListener("click", () => {
      const open = emojiPicker?.hidden;
      hidePickers();
      if (emojiPicker) emojiPicker.hidden = !open;
      emojiOpen = !!open;
    });

    document.getElementById("cdMemeToggle")?.addEventListener("click", () => {
      const open = memePicker?.hidden;
      hidePickers();
      if (memePicker) memePicker.hidden = !open;
    });

    document.querySelectorAll("[data-send-yahoo]").forEach((btn) => {
      btn.addEventListener("click", () =>
        sendPickerMessage("yahoo", btn.dataset.sendYahoo, yahooPicker)
      );
    });

    document.querySelectorAll("[data-send-emoji]").forEach((btn) => {
      btn.addEventListener("click", () =>
        sendPickerMessage("emoji", btn.dataset.sendEmoji, emojiPicker)
      );
    });

    document.querySelectorAll("[data-send-meme]").forEach((btn) => {
      btn.addEventListener("click", () =>
        sendPickerMessage("meme", btn.dataset.sendMeme, memePicker)
      );
    });
  }

  /* ---------- Shell ---------- */

  function isMobileCd() {
    return window.matchMedia("(max-width: 820px)").matches;
  }

  function updateFabBadge() {
    const badge = document.getElementById("cdChatFabBadge");
    if (!badge) return;
    if (unreadChat > 0) {
      badge.hidden = false;
      badge.textContent = unreadChat > 9 ? "9+" : String(unreadChat);
    } else {
      badge.hidden = true;
    }
  }

  function syncFabVisibility() {
    const fab = document.getElementById("cdChatFab");
    if (!fab) return;
    const online = !window.TuviNet || window.TuviNet.isOnline();
    const show =
      online &&
      document.body.classList.contains("is-chart") &&
      isMobileCd();
    fab.hidden = !show;
    if (!show && sheetOpen) closeCdSheet(true);
  }

  function askNotificationPermission() {
    if (notifAsked) return;
    notifAsked = true;
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
  }

  function pushDesktopNotice(row) {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    if (document.visibilityState === "visible" && mainTab === "chat") return;
    let preview = row.body || "";
    if (row.kind === "image") preview = "[Ảnh]";
    else if (row.kind === "emoji" || row.kind === "yahoo" || row.kind === "meme") {
      preview = row.body || "[Biểu cảm]";
    } else {
      preview = String(preview).slice(0, 80);
    }
    try {
      const n = new Notification("Chat Tử Vi", {
        body: `${row.nickname || "Ai đó"}: ${preview}`,
        tag: "tuvi-chat-" + (row.room_id || "public"),
        silent: false
      });
      n.onclick = () => {
        window.focus();
        n.close();
        if (isMobileCd()) openCdSheet(true);
        else {
          mainTab = "chat";
          document.querySelector('[data-cd-main="chat"]')?.click();
        }
      };
    } catch {
      /* ignore */
    }
  }

  function noteIncomingChat(row) {
    if (row?.user_id && authUser?.id && row.user_id === authUser.id) return;
    if (row?.id && isMyMsg(row.id, row)) return;

    if (sheetOpen && mainTab === "chat") return;
    if (mainTab === "chat" && document.getElementById("cdChatList")) {
      const rail = document.getElementById("communityRail");
      if (rail) {
        const r = rail.getBoundingClientRect();
        const visible = r.top < window.innerHeight && r.bottom > 0;
        if (visible && !isMobileCd()) {
          pushDesktopNotice(row);
          return;
        }
        if (visible && isMobileCd() && sheetOpen) return;
      }
    }
    unreadChat += 1;
    updateFabBadge();
    try {
      document.title =
        unreadChat > 0
          ? `(${unreadChat}) Chat · Lá Số Tử Vi`
          : "Lá Số Tử Vi";
    } catch {
      /* ignore */
    }
    pushDesktopNotice(row);
  }

  function syncCloudActions() {
    const box = document.getElementById("chartCloudActions");
    if (!box) return;
    box.hidden = !authUser || !document.body.classList.contains("is-chart");
  }

  function bindCloudChartActions() {
    const saveBtn = document.getElementById("saveChartCloudBtn");
    const loadBtn = document.getElementById("loadSavedChartsBtn");
    if (saveBtn && saveBtn.dataset.bound !== "1") {
      saveBtn.dataset.bound = "1";
      saveBtn.addEventListener("click", () => saveCurrentChartCloud());
    }
    if (loadBtn && loadBtn.dataset.bound !== "1") {
      loadBtn.dataset.bound = "1";
      loadBtn.addEventListener("click", () => openSavedChartsPicker());
    }
  }

  function buildChartTitle(form, state) {
    const g = form?.gender || state?.gender || "";
    const d = form?.day || state?.solar?.day || state?.lunar?.day || "";
    const m = form?.month || state?.solar?.month || state?.lunar?.month || "";
    const y = form?.year || state?.solar?.year || state?.lunar?.year || "";
    return `${g} ${d}/${m}/${y}`.trim().slice(0, 80) || "Lá số đã lưu";
  }

  async function saveCurrentChartCloud() {
    if (!authUser) {
      window.alert("Đăng nhập để lưu lá số vào tài khoản.");
      openAuthPrompt();
      return;
    }
    const form =
      window.BirthFormEngine?.readFormForSave?.() || null;
    const state = window.BirthFormEngine?.getState?.() || window.birthChartState;
    if (!form && !state) {
      window.alert("Chưa có lá số để lưu.");
      return;
    }
    const payload = form || {
      mode: "solar",
      day: state.solar?.day,
      month: state.solar?.month,
      year: state.solar?.year,
      time: state.time,
      gender: state.gender,
      leap: !!state.lunar?.leap
    };
    const titleDefault = buildChartTitle(payload, state);
    const title = window.prompt("Tên lá số lưu:", titleDefault);
    if (!title || !String(title).trim()) return;
    try {
      const sb = await db();
      const { error } = await sb.from("saved_charts").insert({
        user_id: authUser.id,
        title: String(title).trim().slice(0, 80),
        payload,
        updated_at: new Date().toISOString()
      });
      if (error) throw error;
      window.alert("Đã lưu lá số vào tài khoản.");
    } catch (err) {
      window.alert(
        "Lưu lỗi: " +
          (err.message || err) +
          "\nChạy docs/supabase-forum-v6-delete-room-saved-charts.sql nếu chưa."
      );
    }
  }

  async function openSavedChartsPicker() {
    if (!authUser) {
      window.alert("Đăng nhập để xem lá đã lưu.");
      openAuthPrompt();
      return;
    }
    try {
      const sb = await db();
      const { data, error } = await sb
        .from("saved_charts")
        .select("id, title, payload, updated_at")
        .eq("user_id", authUser.id)
        .order("updated_at", { ascending: false })
        .limit(30);
      if (error) throw error;
      const rows = data || [];
      if (!rows.length) {
        window.alert("Chưa có lá nào được lưu.");
        return;
      }
      const lines = rows
        .map(
          (r, i) =>
            `${i + 1}. ${r.title} (${formatTime(r.updated_at)})`
        )
        .join("\n");
      const pick = window.prompt(
        `Chọn số lá để mở (hoặc xóa: x1, x2…):\n\n${lines}`,
        "1"
      );
      if (!pick) return;
      const del = String(pick).trim().match(/^x(\d+)$/i);
      if (del) {
        const idx = Number(del[1]) - 1;
        const row = rows[idx];
        if (!row) return;
        if (!window.confirm(`Xóa “${row.title}”?`)) return;
        const { error: delErr } = await sb
          .from("saved_charts")
          .delete()
          .eq("id", row.id);
        if (delErr) throw delErr;
        window.alert("Đã xóa.");
        return;
      }
      const idx = Number(String(pick).trim()) - 1;
      const row = rows[idx];
      if (!row?.payload) {
        window.alert("Số không hợp lệ.");
        return;
      }
      const ok = window.BirthFormEngine?.restoreFromSaved?.(row.payload, true);
      if (!ok) window.alert("Không mở được lá đã lưu.");
    } catch (err) {
      window.alert(
        "Tải lá đã lưu lỗi: " +
          (err.message || err) +
          "\nChạy docs/supabase-forum-v6-delete-room-saved-charts.sql nếu chưa."
      );
    }
  }

  function ensureRailSlot(height) {
    const rail = document.getElementById("communityRail");
    if (!rail) return null;
    let slot = rail.querySelector(".cd-rail-slot");
    if (!slot) {
      slot = document.createElement("div");
      slot.className = "cd-rail-slot";
      slot.setAttribute("aria-hidden", "true");
      rail.appendChild(slot);
    }
    slot.style.height = Math.max(180, Math.round(height || 420)) + "px";
    return slot;
  }

  async function openCdSheet(preferChat) {
    if (!isMobileCd()) {
      document
        .getElementById("communityRail")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    const inner = railInner();
    const rail = document.getElementById("communityRail");
    const sheet = document.getElementById("cdChatSheet");
    const sheetBody = document.getElementById("cdChatSheetBody");
    const backdrop = document.getElementById("cdSheetBackdrop");
    if (!inner || !rail || !sheet || !sheetBody) return;

    ensureRailSlot(inner.getBoundingClientRect().height || 480);
    sheetBody.appendChild(inner);
    sheet.hidden = false;
    if (backdrop) backdrop.hidden = false;
    document.body.classList.add("cd-sheet-open");
    sheetOpen = true;
    unreadChat = 0;
    updateFabBadge();

    if (preferChat !== false) {
      mainTab = "chat";
      inner.querySelectorAll(".cd-main-tab").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.cdMain === "chat");
      });
      if (isConfigured()) await showChat();
    }
  }

  function closeCdSheet(silent) {
    const inner = railInner();
    const rail = document.getElementById("communityRail");
    const sheet = document.getElementById("cdChatSheet");
    const backdrop = document.getElementById("cdSheetBackdrop");
    const slot = rail?.querySelector(".cd-rail-slot");
    if (inner && rail) {
      rail.appendChild(inner);
    }
    slot?.remove();
    if (sheet) sheet.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.body.classList.remove("cd-sheet-open");
    sheetOpen = false;
    if (!silent) {
      /* keep current tab */
    }
  }

  function bindFabUi() {
    if (fabUiBound) return;
    fabUiBound = true;
    document.getElementById("cdChatFab")?.addEventListener("click", () => {
      openCdSheet(true);
    });
    document.getElementById("cdSheetClose")?.addEventListener("click", () => {
      closeCdSheet();
    });
    document.getElementById("cdSheetBackdrop")?.addEventListener("click", () => {
      closeCdSheet();
    });
    window.addEventListener("resize", () => {
      syncFabVisibility();
      if (!isMobileCd() && sheetOpen) closeCdSheet(true);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && sheetOpen) closeCdSheet();
    });
  }

  function bindMainTabs() {
    const root = railInner();
    root?.querySelectorAll("[data-cd-main]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mainTab = btn.dataset.cdMain === "chat" ? "chat" : "forum";
        root.querySelectorAll(".cd-main-tab").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.cdMain === mainTab);
        });
        if (mainTab === "chat") {
          if (sheetOpen) unreadChat = 0;
          updateFabBadge();
          showChat();
        } else {
          stopChatRealtime();
          showForumFeed();
        }
      });
    });
  }

  async function renderPanel() {
    const inner = railInner();
    if (!inner) return;

    if (window.TuviNet && !window.TuviNet.isOnline()) {
      inner.innerHTML =
        window.TuviNet.offlineCommunityHtml?.() ||
        `<div class="cd-rail-head"><h2>Cộng đồng</h2></div>
         <p class="cd-empty">Đang offline — chat/forum cần mạng.</p>`;
      paintAuthChrome();
      syncFabVisibility();
      return;
    }

    if (!isConfigured()) {
      inner.innerHTML = setupHtml();
      paintAuthChrome();
      syncFabVisibility();
      return;
    }

    try {
      await getClient();
    } catch (err) {
      inner.innerHTML = `<div class="cd-rail-head"><h2>Cộng đồng</h2></div>
        <p class="cd-empty is-error">${esc(err.message || err)}</p>`;
      paintAuthChrome();
      syncFabVisibility();
      return;
    }

    inner.innerHTML = shellHtml();
    bindMainTabs();
    paintAuthChrome();

    const params = new URLSearchParams(location.search);
    const deepPost = params.get("cd_post");
    if (deepPost) {
      mainTab = "forum";
      await showForumDetail(deepPost);
      syncFabVisibility();
      return;
    }

    if (mainTab === "chat") await showChat();
    else await showForumFeed();
    syncFabVisibility();
  }

  function mount() {
    bindFabUi();
    bindCloudChartActions();
    renderPanel();
    syncFabVisibility();
    syncCloudActions();
  }

  window.LuanCongDongEngine = {
    renderPanel: mount,
    topics: TOPICS,
    openChatSheet: () => openCdSheet(true),
    closeChatSheet: () => closeCdSheet()
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }

  document.addEventListener("tuvi:chart-shown", () => {
    setTimeout(mount, 50);
  });

  document.addEventListener("tuvi:net", () => {
    setTimeout(mount, 30);
  });
})();
