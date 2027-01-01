/* =====================================================================
   HARBORLINK PARTNERS — account client (register / login / session)
   ---------------------------------------------------------------------
   Thin wrapper over Supabase Auth on the unified solomon-kin-platform
   project. Sign-ups pass app_domain in the user metadata so the
   platform's confirmation-email system brands the confirmation email
   for harborlinkpartners.com, and emailRedirectTo returns the new
   account holder to this site's own confirmation page.
   ===================================================================== */
(function () {
  "use strict";
  var cfg = window.HLP_CONFIG || {};
  var client = null;

  function ready() {
    if (client) return true;
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) return false;
    if (typeof window.supabase === "undefined" || !window.supabase.createClient) return false;
    client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    return true;
  }

  function signUp(fullName, organization, email, password) {
    if (!ready()) return Promise.reject(new Error("not-connected"));
    return client.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          app_domain: cfg.APP_DOMAIN,
          full_name: fullName,
          organization: organization || ""
        },
        emailRedirectTo: cfg.EMAIL_CONFIRM_URL
      }
    });
  }

  function signIn(email, password) {
    if (!ready()) return Promise.reject(new Error("not-connected"));
    return client.auth.signInWithPassword({ email: email, password: password });
  }

  function signOut() {
    if (!ready()) return Promise.resolve();
    return client.auth.signOut();
  }

  function getSession() {
    if (!ready()) return Promise.resolve(null);
    return client.auth.getSession().then(function (res) {
      return (res && res.data && res.data.session) || null;
    });
  }

  /* Message helpers shared by the auth pages. */
  function showMsg(el, kind, text) {
    if (!el) return;
    el.className = "form-msg show " + kind;
    el.textContent = text;
  }

  window.HLP_AUTH = {
    ready: ready,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    getSession: getSession,
    showMsg: showMsg
  };
})();
