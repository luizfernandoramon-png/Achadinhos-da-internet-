// Achadinhos da Internet — tela inicial de login (Supabase Auth)
// Conta fica salva em Authentication → Users no Supabase.
// Senha nunca é guardada em texto puro: o Supabase salva só o hash.
(function () {
  var SUPABASE_URL = "https://heyidllnarvytnhglywl.supabase.co";
  var SUPABASE_KEY = "sb_publishable_qAl-XYoSnxlWQ29LIvBiYw_zBizPZEc";

  function start() {
    if (!window.supabase || !window.supabase.createClient) return;
    var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    var style = document.createElement("style");
    style.textContent = [
      "#ach-login{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;",
      "background:rgba(10,12,16,.92);padding:20px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
      "#ach-login .box{width:100%;max-width:400px;background:#171a21;border:1px solid #262b36;",
      "border-radius:16px;padding:24px;color:#f2f3f5}",
      "#ach-login h2{margin:0 0 4px;font-size:22px}",
      "#ach-login p{margin:0 0 16px;color:#9aa3b2;font-size:14px;line-height:1.45}",
      "#ach-login label{display:block;font-size:13px;color:#c7cdd8;margin:12px 0 6px}",
      "#ach-login input{width:100%;box-sizing:border-box;padding:12px;border-radius:10px;",
      "border:1px solid #2c333f;background:#10131a;color:#f2f3f5;font-size:16px}",
      "#ach-login button{width:100%;padding:13px;margin-top:14px;border:0;border-radius:10px;",
      "font-size:15px;font-weight:600;cursor:pointer}",
      "#ach-login .primary{background:#ffb020;color:#1a1405}",
      "#ach-login .link{background:transparent;color:#9aa3b2;font-weight:500;padding:8px}",
      "#ach-login .msg{margin-top:14px;padding:12px;border-radius:10px;background:#10131a;",
      "border:1px solid #262b36;font-size:14px;line-height:1.5;display:none;white-space:pre-wrap}",
      "#ach-user{position:fixed;right:14px;bottom:14px;z-index:9998;display:none;gap:8px;align-items:center;",
      "background:#171a21;border:1px solid #262b36;color:#f2f3f5;border-radius:999px;padding:8px 8px 8px 14px;",
      "font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:13px;max-width:calc(100vw - 28px)}",
      "#ach-user span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "#ach-user button{border:0;border-radius:999px;background:#ffb020;color:#1a1405;",
      "padding:7px 12px;font-weight:600;cursor:pointer}"
    ].join("");
    document.head.appendChild(style);

    var overlay = document.createElement("div");
    overlay.id = "ach-login";
    overlay.innerHTML =
      '<div class="box">' +
      "<h2>Achadinhos da Internet</h2>" +
      '<p id="ach-sub">Entre na sua conta pra ver as ofertas do seu jeito.</p>' +
      '<label for="ach-email">E-mail</label>' +
      '<input id="ach-email" type="email" autocomplete="email" placeholder="voce@email.com">' +
      '<label for="ach-pass">Senha</label>' +
      '<input id="ach-pass" type="password" autocomplete="current-password" placeholder="Sua senha">' +
      '<div id="ach-repeat-wrap" style="display:none">' +
      '<label for="ach-pass2">Repetir senha</label>' +
      '<input id="ach-pass2" type="password" autocomplete="new-password" placeholder="Repita a senha">' +
      "</div>" +
      '<button id="ach-main" class="primary">Entrar</button>' +
      '<button id="ach-toggle" class="link">Ainda não tenho conta — criar conta</button>' +
      '<button id="ach-forgot" class="link">Esqueci minha senha</button>' +
      '<button id="ach-visitor" class="link">Ver ofertas sem conta</button>' +
      '<div id="ach-msg" class="msg"></div>' +
      "</div>";
    document.body.appendChild(overlay);

    var chip = document.createElement("div");
    chip.id = "ach-user";
    chip.innerHTML = '<span id="ach-who"></span><button id="ach-out">Sair</button>';
    document.body.appendChild(chip);

    var mode = "signin";
    var $ = function (id) { return document.getElementById(id); };

    function msg(text, ok) {
      var el = $("ach-msg");
      el.textContent = text;
      el.style.display = "block";
      el.style.borderColor = ok ? "#1f7a4d" : "#a33";
    }

    function setMode(next) {
      mode = next;
      var signup = mode === "signup";
      $("ach-repeat-wrap").style.display = signup ? "block" : "none";
      $("ach-main").textContent = signup ? "Criar conta" : "Entrar";
      $("ach-toggle").textContent = signup
        ? "Já tenho conta — entrar"
        : "Ainda não tenho conta — criar conta";
      $("ach-sub").textContent = signup
        ? "Crie sua conta pra salvar suas preferências e ver ofertas do seu jeito."
        : "Entre na sua conta pra ver as ofertas do seu jeito.";
      $("ach-pass").setAttribute("autocomplete", signup ? "new-password" : "current-password");
    }

    function showUser(user) {
      overlay.style.display = "none";
      if (user) {
        var name = (user.email || "").split("@")[0];
        $("ach-who").textContent = "Olá, " + name + " 👋";
        chip.style.display = "flex";
      } else {
        chip.style.display = "none";
      }
    }

    $("ach-toggle").addEventListener("click", function () {
      setMode(mode === "signin" ? "signup" : "signin");
    });

    $("ach-visitor").addEventListener("click", function () {
      try { sessionStorage.setItem("ach-visitor", "1"); } catch (e) {}
      showUser(null);
    });

    $("ach-out").addEventListener("click", function () {
      client.auth.signOut().then(function () {
        try { sessionStorage.removeItem("ach-visitor"); } catch (e) {}
        chip.style.display = "none";
        overlay.style.display = "grid";
        setMode("signin");
      });
    });

    $("ach-forgot").addEventListener("click", function () {
      var email = $("ach-email").value.trim();
      if (!email) return msg("Digite seu e-mail acima primeiro.", false);
      client.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
      }).then(function (res) {
        if (res.error) return msg("Erro: " + res.error.message, false);
        msg("Enviamos um link de recuperação para " + email + ". Confira sua caixa de entrada.", true);
      });
    });

    $("ach-main").addEventListener("click", function () {
      var email = $("ach-email").value.trim();
      var pass = $("ach-pass").value;
      if (!email || !pass) return msg("Preencha e-mail e senha.", false);

      if (mode === "signup") {
        if (pass.length < 6) return msg("A senha precisa de pelo menos 6 caracteres.", false);
        if (pass !== $("ach-pass2").value) return msg("As senhas não conferem. Repita a mesma senha.", false);
        client.auth.signUp({
          email: email,
          password: pass,
          options: { emailRedirectTo: window.location.origin + window.location.pathname }
        }).then(function (res) {
          if (res.error) return msg("Erro ao criar conta: " + res.error.message, false);
          if (res.data && res.data.session) return showUser(res.data.user);
          msg("Conta criada! Enviamos um e-mail de confirmação para " + email +
              ". Confirme por lá e depois entre aqui com sua senha.", true);
          setMode("signin");
        });
      } else {
        client.auth.signInWithPassword({ email: email, password: pass }).then(function (res) {
          if (res.error) return msg("Erro ao entrar: " + res.error.message, false);
          showUser(res.data.user);
        });
      }
    });

    ["ach-email", "ach-pass", "ach-pass2"].forEach(function (id) {
      $(id).addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") $("ach-main").click();
      });
    });

    client.auth.getSession().then(function (res) {
      var session = res.data && res.data.session;
      if (session && session.user) return showUser(session.user);
      var visitor = false;
      try { visitor = sessionStorage.getItem("ach-visitor") === "1"; } catch (e) {}
      if (visitor) showUser(null);
    });

    client.auth.onAuthStateChange(function (_event, session) {
      if (session && session.user) showUser(session.user);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
