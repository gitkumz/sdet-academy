/* SDET Academy app engine — hash routing, rendering, progress.
   Routes: #/ dashboard · #/paths · #/module/:id · #/lesson/:moduleId/:topicIndex
           #/coding #/amazon #/qa #/quiz #/daily #/workspace #/mock #/progress */
(function () {
  "use strict";
  var DATA = window.SDET_DATA;
  var app = document.getElementById("app");

  /* ---------- storage helpers ---------- */
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  function getDone() { return load("sdetDoneV2", {}); }
  function isDone(mid, topic) { return !!getDone()[mid + "::" + topic]; }
  function totalTopics() { return DATA.modules.reduce(function (s, m) { return s + m.topics.length; }, 0); }
  function doneCount() {
    var d = getDone(), n = 0;
    DATA.modules.forEach(function (m) { m.topics.forEach(function (t) { if (d[m.id + "::" + t]) n++; }); });
    return n;
  }
  function moduleDone(m) { var d = getDone(); return m.topics.filter(function (t) { return d[m.id + "::" + t]; }).length; }
  function hasLesson(mid, topic) { return !!DATA.lessons[mid + "::" + topic]; }
  function detailedCount() { return Object.keys(DATA.lessons).length; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* Light inline formatting for lesson text: `code` and **bold** */
  function fmt(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function listHtml(items, ordered) {
    if (!items || !items.length) return "";
    var tag = ordered ? "ol" : "ul";
    return "<" + tag + ">" + items.map(function (i) { return "<li>" + fmt(i) + "</li>"; }).join("") + "</" + tag + ">";
  }

  function updateSidebar() {
    var total = totalTopics(), done = doneCount();
    var pct = total ? Math.round(done / total * 100) : 0;
    document.getElementById("sidePct").textContent = pct + "%";
    document.getElementById("sideDone").textContent = done + " / " + total;
    document.getElementById("sideRing").style.setProperty("--p", pct);
  }
  function setActiveNav(route) {
    document.querySelectorAll("#mainNav a").forEach(function (a) {
      a.classList.toggle("active", a.dataset.route === route);
    });
  }

  /* ---------- shared components ---------- */
  function moduleCard(m) {
    var done = moduleDone(m), pct = Math.round(done / m.topics.length * 100);
    var detailed = m.topics.filter(function (t) { return hasLesson(m.id, t); }).length;
    return '<article class="module"><div class="mod-top"><span class="mod-icon">' + m.icon + '</span>' +
      '<span class="tag' + (done === m.topics.length ? " done" : "") + '">' + done + "/" + m.topics.length + ' DONE</span></div>' +
      "<h3>" + esc(m.name) + "</h3><p>" + esc(m.desc) + "</p>" +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="mod-bottom"><span class="muted">' + m.topics.length + " topics · " + detailed + ' detailed</span>' +
      '<a class="open-btn" href="#/module/' + m.id + '">Explore →</a></div></article>';
  }
  function dailyHtml(compact) {
    var saved = load("sdetDailyV2", {});
    var items = DATA.daily.map(function (item, i) {
      return '<li><label><input type="checkbox" data-daily="' + i + '"' + (saved[i] ? " checked" : "") +
        "><span>" + esc(item) + "</span></label></li>";
    }).join("");
    var done = DATA.daily.filter(function (_, i) { return saved[i]; }).length;
    var pct = Math.round(done / DATA.daily.length * 100);
    return '<div class="card"><h2>📅 Daily learning plan</h2>' +
      '<p class="muted">90-minute routine · <span id="dailySummary">' + done + " of " + DATA.daily.length + ' tasks done</span></p>' +
      '<div class="bar"><i id="dailyBar" style="width:' + pct + '%"></i></div>' +
      '<ul class="daily-list">' + items + "</ul>" +
      (compact ? '<a class="btn secondary" href="#/daily">Open daily plan</a>' : "") + "</div>";
  }
  function bindDaily() {
    document.querySelectorAll("[data-daily]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var saved = load("sdetDailyV2", {});
        saved[cb.dataset.daily] = cb.checked;
        save("sdetDailyV2", saved);
        var done = DATA.daily.filter(function (_, i) { return saved[i]; }).length;
        var bar = document.getElementById("dailyBar"), sum = document.getElementById("dailySummary");
        if (bar) bar.style.width = Math.round(done / DATA.daily.length * 100) + "%";
        if (sum) sum.textContent = done + " of " + DATA.daily.length + " tasks done";
      });
    });
  }

  /* ---------- pages ---------- */
  function pageDashboard() {
    setActiveNav("dashboard");
    var total = totalTopics(), done = doneCount(), pct = Math.round(done / total * 100);
    var last = load("sdetLastLesson", null);
    var continueHtml;
    if (last) {
      continueHtml = '<div class="continue-card"><strong>Continue learning</strong>' +
        '<p class="muted" style="margin:4px 0 10px">' + esc(last.moduleName) + " · " + esc(last.topic) + "</p>" +
        '<a class="btn" href="#/lesson/' + last.moduleId + "/" + last.topicIndex + '">Resume lesson →</a></div>';
    } else {
      continueHtml = '<div class="continue-card"><strong>Start here</strong>' +
        '<p class="muted" style="margin:4px 0 10px">Selenium first, then TestNG — one topic at a time, perfect before next.</p>' +
        '<a class="btn" href="#/lesson/selenium/0">Selenium Topic 1 →</a></div>';
    }
    app.innerHTML =
      '<section class="hero"><div class="eyebrow">YOUR PRACTICAL SDET LEARNING SPACE</div>' +
      "<h1>Learn it. Build it. <span>Explain it.</span></h1>" +
      "<p>A structured path from Java fundamentals to production-style automation frameworks, with detailed lessons, practical code, interview questions and mock practice.</p>" +
      '<div class="hero-badges"><span>✦ 11 learning paths</span><span>⌘ ' + total + ' topics</span><span>✓ ' +
      detailedCount() + ' detailed lessons ready</span></div></section>' +
      '<div class="dash-grid"><div>' +
      '<section class="card"><h2>Progress overview</h2><div class="progress-overview">' +
      '<div class="ring big" style="--p:' + pct + '"><span>' + pct + '%</span></div>' +
      '<div><div class="stat-row">' +
      '<div class="stat"><strong>' + done + '</strong><small>topics completed</small></div>' +
      '<div class="stat"><strong>' + (total - done) + '</strong><small>topics remaining</small></div>' +
      '<div class="stat"><strong>' + detailedCount() + '</strong><small>detailed lessons</small></div></div>' +
      continueHtml + "</div></div></section>" +
      '<div class="section-head"><div><h2>Your learning paths</h2><p>Follow the sequence and mark each topic when you are confident.</p></div>' +
      '<a href="#/paths">View all paths →</a></div>' +
      '<div class="modules">' + DATA.modules.slice(0, 4).map(moduleCard).join("") + "</div>" +
      '</div><aside>' + dailyHtml(true) + "</aside></div>";
    bindDaily();
  }

  function pagePaths() {
    setActiveNav("paths");
    app.innerHTML = '<div class="section-head"><div><h2>Learning paths</h2>' +
      "<p>11 paths · " + totalTopics() + " topics. Detailed lessons are marked; the rest are in preparation, module by module.</p></div></div>" +
      '<div class="modules">' + DATA.modules.map(moduleCard).join("") + "</div>";
  }

  function findModule(id) { return DATA.modules.find(function (m) { return m.id === id; }); }

  function pageModule(id) {
    setActiveNav("paths");
    var m = findModule(id);
    if (!m) { app.innerHTML = '<div class="card"><h2>Path not found</h2><p><a href="#/paths">Back to learning paths</a></p></div>'; return; }
    var cards = m.topics.map(function (t, i) {
      var detailed = hasLesson(m.id, t), done = isDone(m.id, t);
      return '<article class="module"><div class="mod-top"><span class="mod-icon">' + m.icon + "</span>" +
        (done ? '<span class="tag done">COMPLETED</span>'
              : detailed ? '<span class="tag">DETAILED LESSON</span>'
              : '<span class="tag pending">IN PREPARATION</span>') + "</div>" +
        "<h3>" + (i + 1) + ". " + esc(t) + "</h3>" +
        '<p>' + (detailed ? "Full 12-section lesson: explanation, code, framework example, interview Q&A."
                          : "Detailed 12-section lesson is in preparation for this topic.") + "</p>" +
        '<div class="mod-bottom"><span class="muted">Topic ' + (i + 1) + " of " + m.topics.length + "</span>" +
        '<a class="open-btn" href="#/lesson/' + m.id + "/" + i + '">Open →</a></div></article>';
    }).join("");
    app.innerHTML = '<p><a href="#/paths">← All learning paths</a></p>' +
      '<section class="hero"><div class="eyebrow">LEARNING PATH · ' + m.topics.length + ' TOPICS</div>' +
      "<h1>" + m.icon + " " + esc(m.name) + "</h1><p>" + esc(m.desc) + "</p></section>" +
      '<div class="modules">' + cards + "</div>";
  }

  var SECTIONS = [
    ["what", "1. What is it?"], ["why", "2. Why do we need it?"], ["how", "3. How does it work?"],
    ["syntax", "4. Syntax and important concepts"], ["code", "5. Java code example"],
    ["framework", "6. Real-time framework example"], ["flow", "7. Execution flow"],
    ["mistakes", "8. Common mistakes and troubleshooting"], ["qa", "9. Interview questions"],
    ["practice", "10. Practice exercises"], ["revision", "11. Quick revision"],
    ["oneline", "12. One-line interview answer"]
  ];

  function lessonBody(lesson) {
    var html = "";
    SECTIONS.forEach(function (sec) {
      var key = sec[0], title = sec[1], val = lesson[key];
      html += '<h2 id="sec-' + key + '">' + title + "</h2>";
      if (key === "code") {
        html += "<pre><code>" + esc(val) + "</code></pre>";
      } else if (key === "qa") {
        [["basic", "Basic"], ["intermediate", "Intermediate"], ["advanced", "Advanced"]].forEach(function (lvl) {
          var items = (val && val[lvl[0]]) || [];
          if (!items.length) return;
          html += "<h3>" + lvl[1] + "</h3><ol>" + items.map(function (qa) {
            return "<li><strong>" + fmt(qa[0]) + "</strong><br>" + fmt(qa[1]) + "</li>";
          }).join("") + "</ol>";
        });
      } else if (key === "oneline") {
        html += '<div class="callout success"><strong>Say it like this:</strong> ' + fmt(val) + "</div>";
      } else if (key === "what") {
        html += '<div class="callout">' + fmt(val) + "</div>";
      } else if (Array.isArray(val)) {
        html += listHtml(val, key === "how" || key === "flow" || key === "practice");
      } else {
        html += "<p>" + fmt(val) + "</p>";
      }
    });
    return html;
  }


  function seleniumFundamentalsTabs() {
    return `
      <div class="java-lesson-head">
        <div class="java-breadcrumb">Learning Paths › Selenium WebDriver › <b>Selenium fundamentals</b></div>
        <div class="java-title-row"><div><div class="eyebrow">SELENIUM WEBDRIVER · BEGINNER</div><h1>Selenium fundamentals</h1><p>Understand what Selenium is, how WebDriver controls a browser, and how to write your first Java automation test.</p></div><span class="java-read-time">◷ 25 min · Beginner</span></div>
      </div>
      <div class="java-tabs">
        <button class="java-tab active" data-sel-tab="0">Overview</button><button class="java-tab" data-sel-tab="1">Explanation</button><button class="java-tab" data-sel-tab="2">Examples</button><button class="java-tab" data-sel-tab="3">Interview Q&amp;A</button><button class="java-tab" data-sel-tab="4">Practice</button>
      </div>
      <section class="java-panel active" data-sel-panel="0">
        <div class="java-grid three">
          <div class="java-card blue"><h3>🎯 In simple words</h3><p>Selenium is a browser automation tool. It lets Java code perform browser actions such as opening a page, finding elements, clicking buttons and checking text.</p></div>
          <div class="java-card gold"><h3>💡 Real-life example</h3><p>A tester repeatedly checks login, search and checkout flows. Selenium automates those repeatable browser checks and reports whether expected results appear.</p></div>
          <div class="java-card green"><h3>✅ Learning goals</h3><ul><li>Understand Selenium components</li><li>Know WebDriver architecture</li><li>Create a browser session</li><li>Write a first Java test</li><li>Close sessions correctly</li></ul></div>
        </div>
        <div class="java-card"><h3>What Selenium can automate</h3><ul><li>Web application workflows in supported browsers.</li><li>Form entry, links, buttons, dropdowns and browser navigation.</li><li>UI validations as part of regression and smoke test suites.</li></ul><div class="callout warn">Selenium is for web browsers. It does not directly automate desktop applications or bypass CAPTCHA and other human-verification controls.</div></div>
        <button class="btn" data-sel-go="1">Start explanation →</button>
      </section>
      <section class="java-panel" data-sel-panel="1">
        <div class="java-card"><h3>1. Main Selenium components</h3><div class="table-wrap"><table><tr><th>Component</th><th>Purpose</th></tr><tr><td>Selenium WebDriver</td><td>API used by test code to control browsers.</td></tr><tr><td>Browser driver / browser implementation</td><td>Receives WebDriver commands and communicates with the browser.</td></tr><tr><td>Selenium IDE</td><td>Browser extension for recording and playing back simple flows.</td></tr><tr><td>Selenium Grid</td><td>Runs tests across remote machines, browsers or environments.</td></tr></table></div></div>
        <div class="java-card"><h3>2. WebDriver architecture</h3><ol><li>Your Java test calls a Selenium WebDriver method.</li><li>The Selenium client sends a command using the W3C WebDriver protocol.</li><li>The browser-specific driver or browser's WebDriver implementation handles the command.</li><li>The browser performs the action and returns a response.</li><li>Your test checks the result with an assertion.</li></ol><p class="java-note">Remember the flow: Java test → Selenium client → WebDriver protocol → browser driver → browser.</p></div>
        <div class="java-card purple"><h3>3. Important interfaces and classes</h3><ul><li><code>WebDriver</code>: browser-level actions such as <code>get()</code>, <code>getTitle()</code> and <code>quit()</code>.</li><li><code>ChromeDriver</code>, <code>FirefoxDriver</code>, <code>EdgeDriver</code>: browser-specific implementations.</li><li><code>WebElement</code>: represents an element on the page.</li><li><code>By</code>: locator strategies such as ID, CSS Selector and XPath.</li><li><code>WebDriverWait</code>: explicit waiting for a condition.</li></ul><div class="callout">Declare the variable using the interface: <code>WebDriver driver = new ChromeDriver();</code>. This makes switching browser implementations easier.</div></div>
        <div class="java-card"><h3>4. Setup basics</h3><p>Add Selenium Java dependencies to your Maven project. With current Selenium 4 releases, Selenium Manager can help manage browser drivers automatically. Keep browser and Selenium versions compatible.</p><pre><code>&lt;dependency&gt;
  &lt;groupId&gt;org.seleniumhq.selenium&lt;/groupId&gt;
  &lt;artifactId&gt;selenium-java&lt;/artifactId&gt;
  &lt;version&gt;YOUR_COMPATIBLE_VERSION&lt;/version&gt;
&lt;/dependency&gt;</code></pre><p class="java-note">Use a current compatible version in your project rather than copying an old version blindly.</p></div>
        <button class="btn" data-sel-go="2">Next: Examples →</button>
      </section>
      <section class="java-panel" data-sel-panel="2">
        <div class="java-card"><h3>Example 1 — first Selenium Java program</h3><pre><code>import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

public class FirstSeleniumTest {
    public static void main(String[] args) {
        WebDriver driver = new ChromeDriver();

        try {
            driver.manage().window().maximize();
            driver.get("https://example.com");

            System.out.println("Title: " + driver.getTitle());
            System.out.println("URL: " + driver.getCurrentUrl());
        } finally {
            driver.quit();
        }
    }
}</code></pre><p class="java-note">Expected result: the browser opens example.com, prints its page title and URL, and then closes the browser session.</p></div>
        <div class="java-card green"><h3>Example 2 — simple TestNG validation</h3><pre><code>import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class TitleTest {
    @Test
    public void verifyPageTitle() {
        WebDriver driver = new ChromeDriver();
        try {
            driver.get("https://example.com");
            Assert.assertEquals(driver.getTitle(), "Example Domain");
        } finally {
            driver.quit();
        }
    }
}</code></pre><p>In a real framework, create and close the driver in shared setup and teardown methods rather than duplicating driver creation in every test.</p></div>
        <div class="java-card"><h3>Important cleanup methods</h3><div class="table-wrap"><table><tr><th>Method</th><th>What it does</th></tr><tr><td><code>close()</code></td><td>Closes the current browser window.</td></tr><tr><td><code>quit()</code></td><td>Closes all windows and ends the WebDriver session.</td></tr></table></div><div class="callout warn">Use <code>quit()</code> in teardown to prevent leftover browser sessions. Do not use the driver after quitting it.</div></div>
        <button class="btn" data-sel-go="3">Next: Interview Q&amp;A →</button>
      </section>
      <section class="java-panel" data-sel-panel="3">
        <div class="java-card"><h3>Basic questions</h3>
          <div class="java-qa">1. What is Selenium WebDriver?<p>An API that allows test code to automate browser actions using the WebDriver standard.</p></div>
          <div class="java-qa">2. Which languages can work with Selenium?<p>Java, Python, C#, JavaScript and other supported language bindings.</p></div>
          <div class="java-qa">3. What is WebDriver?<p>An interface/API that provides commands to control a browser.</p></div>
          <h3>Intermediate questions</h3>
          <div class="java-qa">4. How does Selenium communicate with the browser?<p>The client uses the W3C WebDriver protocol to send commands to the browser driver or browser implementation.</p></div>
          <div class="java-qa">5. Difference between close() and quit()?<p>close() closes the current window; quit() closes all windows and ends the session.</p></div>
          <div class="java-qa">6. Why use WebDriver as the reference type?<p>It reduces coupling to a specific browser implementation and makes browser selection easier.</p></div>
          <h3>Advanced questions</h3>
          <div class="java-qa">7. How do you make Selenium tests reliable in a framework?<p>Use explicit waits, stable locators, isolated test data, reusable page objects, clear assertions, logging and reliable teardown.</p></div>
          <div class="java-qa">8. Can Selenium automate CAPTCHA?<p>Tests should not attempt to bypass CAPTCHA. Use an approved test-environment strategy, such as a test hook or provider-supported test mode.</p></div>
          <div class="java-qa">9. What is Selenium Grid?<p>A way to run WebDriver tests against remote browser instances and distribute execution across environments.</p></div>
        </div>
        <button class="btn" data-sel-go="4">Next: Practice →</button>
      </section>
      <section class="java-panel" data-sel-panel="4">
        <div class="java-card"><h3>Quick quiz</h3><p id="selQuestion">Question 1 of 5</p><div id="selOptions"></div><div id="selFeedback" class="feedback" hidden></div><button class="btn" id="selCheck">Check answer</button> <button class="btn secondary" id="selNext">Next question</button></div>
        <div class="java-card"><h3>Hands-on practice</h3><ol><li>Create a Maven project and add Selenium Java.</li><li>Launch Chrome and open <code>https://example.com</code>.</li><li>Print the title and current URL.</li><li>Assert the expected title using TestNG.</li><li>Move driver setup and teardown into a reusable BaseTest.</li></ol></div>
        <div class="java-card green"><h3>Quick revision</h3><ul><li>Selenium WebDriver automates browser interactions.</li><li>WebDriver is the interface; ChromeDriver is one implementation.</li><li>The WebDriver protocol connects the client and browser.</li><li>Use assertions to validate expected results.</li><li>Use <code>quit()</code> to end the session.</li></ul><b>Interview one-liner:</b> Selenium WebDriver is a browser automation API that lets test scripts interact with real browsers through the W3C WebDriver protocol.</div>
        <button class="btn" id="selFinish">Mark topic completed ✓</button>
      </section>`;
  }

  function bindSeleniumFundamentals(mid, idx) {
    function activate(n) {
      document.querySelectorAll("[data-sel-tab]").forEach(function(b) { b.classList.toggle("active", Number(b.dataset.selTab) === n); });
      document.querySelectorAll("[data-sel-panel]").forEach(function(p) { p.classList.toggle("active", Number(p.dataset.selPanel) === n); });
    }
    document.querySelectorAll("[data-sel-tab],[data-sel-go]").forEach(function(b) {
      b.addEventListener("click", function() { activate(Number(b.dataset.selTab !== undefined ? b.dataset.selTab : b.dataset.selGo)); });
    });
    var questions = [
      {q:"Which interface is commonly used as the WebDriver reference type?",o:["ChromeDriver","WebDriver","By","WebElement"],a:1,e:"WebDriver is the interface used as the browser-control reference type."},
      {q:"Which method ends the complete WebDriver session?",o:["close()","stop()","quit()","exit()"],a:2,e:"quit() closes all windows and ends the session."},
      {q:"Which protocol does Selenium WebDriver use?",o:["FTP","W3C WebDriver","SMTP","SSH"],a:1,e:"Selenium WebDriver follows the W3C WebDriver standard."},
      {q:"What does WebElement represent?",o:["A browser","A page element","A test suite","A driver executable"],a:1,e:"WebElement represents an element in the web page."},
      {q:"Where should a shared framework usually close the driver?",o:["In every locator","In teardown","Inside every assertion","Nowhere"],a:1,e:"A teardown method such as @AfterMethod can reliably close the test's browser session."}
    ];
    var qi=0, selected=-1;
    function draw() {
      var q=questions[qi];
      document.getElementById("selQuestion").textContent="Question "+(qi+1)+" of "+questions.length+": "+q.q;
      document.getElementById("selOptions").innerHTML=q.o.map(function(o,i){return '<label class="java-option"><input type="radio" name="selOpt" value="'+i+'"> '+esc(o)+'</label>';}).join("");
      document.getElementById("selFeedback").hidden=true; selected=-1;
    }
    document.getElementById("selOptions").addEventListener("change",function(e){if(e.target.name==="selOpt")selected=Number(e.target.value);});
    document.getElementById("selCheck").addEventListener("click",function(){var q=questions[qi],f=document.getElementById("selFeedback");f.hidden=false;f.className="feedback "+(selected===q.a?"ok":"bad");f.textContent=(selected===q.a?"Correct! ":"Review: ")+q.e;});
    document.getElementById("selNext").addEventListener("click",function(){qi=(qi+1)%questions.length;draw();});
    document.getElementById("selFinish").addEventListener("click",function(){var d=getDone(),m=findModule(mid);d[mid+"::"+m.topics[idx]]=true;save("sdetDoneV2",d);updateSidebar();document.getElementById("selFinish").textContent="✓ Topic completed";});
    draw();
  }

  function javaPlatformTabs() {
    return `
      <div class="java-lesson-head">
        <div class="java-breadcrumb">Learning Paths › Core Java Programming › <b>Java platform: JDK, JRE &amp; JVM</b></div>
        <div class="java-title-row"><div><div class="eyebrow">JAVA FUNDAMENTALS · BEGINNER</div><h1>Java platform: JDK, JRE &amp; JVM</h1><p>Understand how Java source code is compiled and executed, and why this matters in an SDET project.</p></div><span class="java-read-time">◷ 20 min · Beginner</span></div>
      </div>
      <div class="java-tabs">
        <button class="java-tab active" data-jp-tab="0">Overview</button><button class="java-tab" data-jp-tab="1">Explanation</button><button class="java-tab" data-jp-tab="2">Examples</button><button class="java-tab" data-jp-tab="3">Interview Q&amp;A</button><button class="java-tab" data-jp-tab="4">Practice</button>
      </div>
      <section class="java-panel active" data-jp-panel="0">
        <div class="java-grid three">
          <div class="java-card blue"><h3>🎯 In simple words</h3><p><b>JDK</b> gives developers the tools to build Java programs.</p><p><b>JRE</b> describes the environment needed to run Java programs.</p><p><b>JVM</b> loads and executes Java bytecode.</p></div>
          <div class="java-card gold"><h3>💡 Simple analogy</h3><p>Think of source code as a recipe, the compiler as the translator, bytecode as the translated instructions, and the JVM as the engine that runs them.</p></div>
          <div class="java-card green"><h3>✅ Learning goals</h3><ul><li>Differentiate JDK, JRE and JVM</li><li>Understand .java and .class files</li><li>Know compile vs run commands</li><li>Relate Java setup to Selenium + TestNG</li></ul></div>
        </div>
        <div class="java-card"><h3>The big picture</h3><div class="type-tree"><b>Java source (.java)</b><div class="tree-branches"><div><b>JDK compiler</b><small>javac compiles source</small></div><div><b>Bytecode (.class)</b><small>Portable instructions</small></div></div><b>JVM executes bytecode</b></div><p class="java-note">A compatible JVM is needed on each target platform. That is the key idea behind Java portability.</p></div>
        <button class="btn" data-jp-go="1">Start explanation →</button>
      </section>
      <section class="java-panel" data-jp-panel="1">
        <div class="java-card"><h3>1. JDK — Java Development Kit</h3><p>The JDK is used to develop Java applications. It includes tools such as <code>javac</code> (compiler), the Java launcher and runtime components.</p><h3>2. JRE — Java Runtime Environment</h3><p>The JRE is the runtime concept: the JVM plus libraries required to run Java applications. Modern Java distributions commonly bundle runtime components with the JDK; a separate JRE download is not always provided.</p><h3>3. JVM — Java Virtual Machine</h3><p>The JVM loads classes, verifies bytecode and executes it. It also manages runtime memory. A JIT compiler may optimise frequently executed code by compiling it into native instructions.</p></div>
        <div class="java-card"><h3>Compare them</h3><div class="table-wrap"><table><tr><th>Term</th><th>Main purpose</th><th>Remember</th></tr><tr><td>JDK</td><td>Develop and compile</td><td>Includes javac and runtime components</td></tr><tr><td>JRE</td><td>Run Java applications</td><td>Runtime libraries + JVM concept</td></tr><tr><td>JVM</td><td>Execute bytecode</td><td>Loads, verifies and runs .class files</td></tr></table></div></div>
        <div class="java-card purple"><h3>Important commands</h3><pre><code>java -version
javac -version
javac HelloSdet.java
java HelloSdet</code></pre><p class="java-note"><code>javac</code> compiles. <code>java</code> launches the program.</p></div>
        <button class="btn" data-jp-go="2">Next: Examples →</button>
      </section>
      <section class="java-panel" data-jp-panel="2">
        <div class="java-card"><h3>Example 1 — compile and run a Java class</h3><pre><code>public class HelloSdet {
    public static void main(String[] args) {
        System.out.println("Hello, SDET Academy!");
    }
}

// Compile: javac HelloSdet.java
// Run:     java HelloSdet</code></pre><p class="java-note">Expected output: <b>Hello, SDET Academy!</b> Compilation creates <code>HelloSdet.class</code>.</p></div>
        <div class="java-card"><h3>Example 2 — where it fits in an SDET project</h3><pre><code>Java test source
      ↓ JDK compiler / Maven
.class bytecode
      ↓ JVM
TestNG test execution
      ↓
Selenium client calls browser driver</code></pre><p>Your JDK compiles the framework and test classes. The JVM runs TestNG and your Selenium automation code.</p></div>
        <div class="java-card green"><h3>Real-time troubleshooting</h3><p>If Maven works on one machine but fails in CI, compare <code>java -version</code>, <code>javac -version</code>, <code>JAVA_HOME</code>, PATH and the Maven compiler configuration. Make sure the IDE, Maven and CI use compatible Java versions.</p></div>
        <button class="btn" data-jp-go="3">Next: Interview Q&amp;A →</button>
      </section>
      <section class="java-panel" data-jp-panel="3">
        <div class="java-card"><h3>Basic</h3><div class="java-qa">What is JVM?<p>The Java Virtual Machine loads, verifies and executes Java bytecode.</p></div><div class="java-qa">What is bytecode?<p>Intermediate instructions generated by javac and stored in .class files.</p></div><h3>Intermediate</h3><div class="java-qa">Differentiate JDK, JRE and JVM.<p>JDK is the development kit, JRE is the runtime environment concept, and JVM executes bytecode.</p></div><div class="java-qa">Why is Java platform independent?<p>Java compiles to bytecode that can run on a compatible JVM on different operating systems.</p></div><h3>Advanced</h3><div class="java-qa">What is JIT?<p>Just-In-Time compilation optimises execution by compiling frequently used bytecode into native instructions at runtime.</p></div><div class="java-qa">How do you troubleshoot Java version mismatch in CI?<p>Check java and javac versions, JAVA_HOME, PATH, Maven compiler/toolchain settings and the CI agent JDK.</p></div></div>
        <button class="btn" data-jp-go="4">Next: Practice →</button>
      </section>
      <section class="java-panel" data-jp-panel="4">
        <div class="java-card"><h3>Quick quiz</h3><p id="jpQuestion">Question 1 of 5: Which command compiles a .java file?</p><div id="jpOptions"></div><div id="jpFeedback" class="feedback" hidden></div><button class="btn" id="jpCheck">Check answer</button> <button class="btn secondary" id="jpNext">Next question</button></div>
        <div class="java-card"><h3>Hands-on practice</h3><ol><li>Run <code>java -version</code> and <code>javac -version</code>.</li><li>Create <code>HelloSdet.java</code>, compile it and run it.</li><li>Find the generated <code>.class</code> file.</li><li>Explain JDK → javac → bytecode → JVM in your own words.</li><li>Check which JDK your IDE and Maven use.</li></ol></div>
        <div class="java-card green"><h3>Quick revision</h3><ul><li>JDK = development tools + runtime components.</li><li>JRE = runtime environment concept.</li><li>JVM = executes bytecode.</li><li>javac compiles; java runs.</li><li>Bytecode + compatible JVM enables portability.</li></ul><b>Interview one-liner:</b> The JDK provides development tools, javac compiles source into bytecode, and the JVM executes that bytecode.</div>
        <button class="btn" id="jpFinish">Mark topic completed ✓</button>
      </section>`;
  }
  function bindJavaPlatformTabs(mid, idx) {
    function activate(n){document.querySelectorAll("[data-jp-tab]").forEach(function(b){b.classList.toggle("active",Number(b.dataset.jpTab)===n);});document.querySelectorAll("[data-jp-panel]").forEach(function(p){p.classList.toggle("active",Number(p.dataset.jpPanel)===n);});}
    document.querySelectorAll("[data-jp-tab],[data-jp-go]").forEach(function(b){b.addEventListener("click",function(){activate(Number(b.dataset.jpTab!==undefined?b.dataset.jpTab:b.dataset.jpGo));});});
    var qs=[{q:"Which command compiles a .java file?",o:["java","javac","jvm","jar"],a:1,e:"javac is the Java compiler."},{q:"Which component executes bytecode?",o:["JDK","JRE","JVM","Javadoc"],a:2,e:"The JVM loads and executes bytecode."},{q:"What file contains compiled bytecode?",o:[".java",".class",".txt",".html"],a:1,e:"javac produces .class files."},{q:"What does JIT stand for?",o:["Java Internal Tool","Just-In-Time","Java Interface Type","Joint Integration Test"],a:1,e:"JIT means Just-In-Time compilation."},{q:"What should you compare when Java versions differ in CI?",o:["Only browser version","java, javac, JAVA_HOME and Maven config","Only screen resolution","Only test name"],a:1,e:"Check runtime, compiler, environment and build configuration."}];
    var qi=0,selected=-1;
    function draw(){var q=qs[qi];document.getElementById("jpQuestion").textContent="Question "+(qi+1)+" of 5: "+q.q;document.getElementById("jpOptions").innerHTML=q.o.map(function(o,i){return '<label class="java-option"><input type="radio" name="jpOpt" value="'+i+'"> '+esc(o)+'</label>';}).join("");document.getElementById("jpFeedback").hidden=true;selected=-1;}
    document.getElementById("jpOptions").addEventListener("change",function(e){if(e.target.name==="jpOpt")selected=Number(e.target.value);});
    document.getElementById("jpCheck").addEventListener("click",function(){var q=qs[qi],f=document.getElementById("jpFeedback");f.hidden=false;f.className="feedback "+(selected===q.a?"ok":"bad");f.textContent=(selected===q.a?"Correct! ":"Try again. ")+q.e;});
    document.getElementById("jpNext").addEventListener("click",function(){qi=(qi+1)%qs.length;draw();});draw();
    document.getElementById("jpFinish").addEventListener("click",function(){var d=getDone(),m=findModule(mid);d[mid+"::"+m.topics[idx]]=true;save("sdetDoneV2",d);updateSidebar();document.getElementById("jpFinish").textContent="✓ Topic completed";});
  }

  function javaDataTypesTabs() {
    return `
      <div class="java-lesson-head">
        <div class="java-breadcrumb">Learning Paths › Core Java Programming › <b>Data Types, Variables and Operators</b></div>
        <div class="java-title-row"><div><div class="eyebrow">JAVA FUNDAMENTALS · BEGINNER</div><h1>Data Types, Variables and Operators</h1><p>Understand what Java stores, how to name values, and how to work with them.</p></div><span class="java-read-time">◷ 20 min · Beginner</span></div>
      </div>
      <div class="java-tabs">
        <button class="java-tab active" data-java-tab="0">Overview</button><button class="java-tab" data-java-tab="1">Explanation</button><button class="java-tab" data-java-tab="2">Examples</button><button class="java-tab" data-java-tab="3">Interview Q&amp;A</button><button class="java-tab" data-java-tab="4">Practice</button>
      </div>
      <section class="java-panel active" data-java-panel="0">
        <div class="java-grid three">
          <div class="java-card blue"><h3>🎯 In simple words</h3><p><b>Data type</b> = what kind of value?</p><p><b>Variable</b> = a named box that stores a value.</p><p><b>Operator</b> = an action such as add, compare or combine.</p></div>
          <div class="java-card gold"><h3>💡 Real-life analogy</h3><div class="analogy"><div><span>📦</span><b>Data type</b><small>Kind of item</small></div><i>→</i><div><span>🏷️</span><b>Variable</b><small>Named box</small></div><i>→</i><div><span>🧮</span><b>Operator</b><small>Action</small></div></div></div>
          <div class="java-card green"><h3>✅ Learning goals</h3><ul><li>8 primitive types</li><li>Reference types</li><li>Variable scopes</li><li>Operator categories</li><li>Automation use cases</li></ul></div>
        </div>
        <div class="java-grid two">
          <div class="java-card"><h3>Java data types</h3><div class="type-tree"><b>Data Types</b><div class="tree-branches"><div><b>Primitive</b><small>byte · short · int · long<br>float · double · char · boolean</small></div><div><b>Reference</b><small>String · Array · Class<br>Interface · Object</small></div></div></div><p class="java-note">Primitive values are simple values. Reference variables refer to objects.</p></div>
          <div class="java-card"><h3>Quick example</h3><pre><code>int age = 25;
String name = "Kumar";
boolean active = true;
int nextAge = age + 1;</code></pre><p class="java-note">Read it as: data type → variable name → value.</p></div>
        </div>
        <button class="btn" data-java-go="1">Start explanation →</button>
      </section>
      <section class="java-panel" data-java-panel="1">
        <div class="java-grid two">
          <div class="java-card"><h3>1. Primitive data types</h3><p>Java has eight primitive types for numbers, characters and true/false values.</p><div class="table-wrap"><table><tr><th>Type</th><th>Size</th><th>Example</th></tr><tr><td>byte</td><td>1 byte</td><td>byte b = 10;</td></tr><tr><td>short</td><td>2 bytes</td><td>short s = 100;</td></tr><tr><td>int</td><td>4 bytes</td><td>int age = 25;</td></tr><tr><td>long</td><td>8 bytes</td><td>long id = 123L;</td></tr><tr><td>float</td><td>4 bytes</td><td>float f = 2.5f;</td></tr><tr><td>double</td><td>8 bytes</td><td>double d = 9.99;</td></tr><tr><td>char</td><td>2 bytes</td><td>char c = 'A';</td></tr><tr><td>boolean</td><td>Not fixed by Java spec</td><td>boolean ok = true;</td></tr></table></div></div>
          <div class="java-card purple"><h3>2. Variables</h3><div class="variable-equation"><span>int</span><b>age</b><em>=</em><strong>25;</strong></div><p><b>Local:</b> inside a method/block; initialize before use.</p><p><b>Instance:</b> belongs to each object.</p><p><b>Static:</b> belongs to the class and is shared.</p><div class="callout warn">Fields get default values. Local variables do not.</div></div>
        </div>
        <div class="java-card"><h3>3. Operators — what each group does</h3><div class="table-wrap"><table><tr><th>Type</th><th>Operators</th><th>Meaning</th><th>Example</th></tr><tr><td>Arithmetic</td><td>+ - * / %</td><td>Calculate</td><td>10 % 3 → 1</td></tr><tr><td>Relational</td><td>== != &gt; &lt; &gt;= &lt;=</td><td>Compare</td><td>age &gt;= 18</td></tr><tr><td>Logical</td><td>&amp;&amp; || !</td><td>Combine conditions</td><td>valid &amp;&amp; active</td></tr><tr><td>Assignment</td><td>= += -= *=</td><td>Store/update</td><td>count += 1</td></tr><tr><td>Unary</td><td>++ -- !</td><td>One operand</td><td>count++</td></tr><tr><td>Ternary</td><td>? :</td><td>Short if/else</td><td>ok ? "Yes" : "No"</td></tr><tr><td>Bitwise</td><td>&amp; | ^ ~ &lt;&lt; &gt;&gt;</td><td>Work on bits</td><td>a &amp; b</td></tr></table></div></div>
        <div class="java-card blue"><h3>Remember these common traps</h3><ul><li>5 / 2 = 2 (integer division); 5.0 / 2 = 2.5.</li><li>For Strings, equals() compares content; == compares references.</li><li>Narrowing casts can lose information.</li></ul></div>
        <button class="btn" data-java-go="2">Next: Examples →</button>
      </section>
      <section class="java-panel" data-java-panel="2">
        <div class="java-card"><h3>Example 1 — variables and calculation</h3><pre><code>int quantity = 3;
double price = 249.50;
String product = "Notebook";
boolean available = true;
double total = quantity * price;
System.out.println(product + ": " + total);</code></pre><p class="java-note">Output: Notebook: 748.5</p></div>
        <div class="java-card"><h3>Example 2 — operators</h3><pre><code>int a = 10, b = 3;
System.out.println(a / b);       // 3
System.out.println(a % b);       // 1
System.out.println(a >= b);      // true
System.out.println(a > 0 && b > 0); // true</code></pre></div>
        <div class="java-card green"><h3>Real-time Selenium example</h3><pre><code>String expectedTitle = "Amazon.com";
String actualTitle = driver.getTitle();
Assert.assertEquals(actualTitle, expectedTitle);</code></pre><p>String stores the titles; the assertion compares their content and fails if they differ.</p></div>
        <button class="btn" data-java-go="3">Next: Interview Q&amp;A →</button>
      </section>
      <section class="java-panel" data-java-panel="3">
        <div class="java-card"><h3>Basic, intermediate and advanced questions</h3>
          <h4>Basic</h4><div class="java-qa">What is a data type? <p>It defines the kind of value a variable can store.</p></div>
          <div class="java-qa">Name the eight primitive types. <p>byte, short, int, long, float, double, char and boolean.</p></div>
          <div class="java-qa">What is an operator? <p>A symbol that performs an operation on values.</p></div>
          <h4>Intermediate</h4><div class="java-qa">Primitive vs reference? <p>Primitive stores simple values; reference variables refer to objects such as String and arrays.</p></div>
          <div class="java-qa">Local vs instance vs static? <p>Local belongs to a block; instance to an object; static to the class.</p></div>
          <div class="java-qa">== vs equals() for String? <p>== compares references; equals() compares content.</p></div>
          <h4>Advanced</h4><div class="java-qa">What does 5 / 2 return? <p>2, because integer division discards the fractional part.</p></div>
          <div class="java-qa">Do local variables get default values? <p>No. They must be initialized before use.</p></div>
        </div>
        <button class="btn" data-java-go="4">Next: Practice →</button>
      </section>
      <section class="java-panel" data-java-panel="4">
        <div class="java-card"><h3>Quick quiz</h3><p id="javaQuestion">Question 1 of 5: Which is a primitive type?</p><div id="javaOptions"></div><div id="javaFeedback" class="feedback" hidden></div><button class="btn" id="javaCheck">Check answer</button> <button class="btn secondary" id="javaNext">Next question</button></div>
        <div class="java-card"><h3>Hands-on practice</h3><ol><li>Create variables for product name, price, quantity and availability.</li><li>Calculate total price and a discounted price.</li><li>Write a condition using && to check availability and quantity.</li><li>Compare two strings with equals().</li></ol></div>
        <div class="java-card green"><h3>Quick revision</h3><ul><li>8 primitive types; String is a reference type.</li><li>Local, instance and static variables have different scopes.</li><li>Operators calculate, compare, combine and update values.</li><li>Use equals() for String content; integer division truncates.</li></ul><b>Interview one-liner:</b> Data types define what can be stored, variables name values, and operators perform actions on them.</div>
        <button class="btn" id="javaFinish">Mark topic completed ✓</button>
      </section>`;
  }
  function bindJavaDataTabs(mid, idx) {
    function activate(n){document.querySelectorAll("[data-java-tab]").forEach(function(b){b.classList.toggle("active",Number(b.dataset.javaTab)===n);});document.querySelectorAll("[data-java-panel]").forEach(function(p){p.classList.toggle("active",Number(p.dataset.javaPanel)===n);});}
    document.querySelectorAll("[data-java-tab],[data-java-go]").forEach(function(b){b.addEventListener("click",function(){activate(Number(b.dataset.javaTab!==undefined?b.dataset.javaTab:b.dataset.javaGo));});});
    var qs=[{q:"Which is a primitive type?",o:["String","int","Array","Object"],a:1,e:"int is one of Java's eight primitive types."},{q:"What is 5 / 2?",o:["2.5","2","3","Error"],a:1,e:"Integer division returns 2."},{q:"Which compares String content?",o:["==","=","equals()","!="],a:2,e:"equals() compares content; == compares references."},{q:"Do local variables get defaults?",o:["Yes","No","Only int","Only String"],a:1,e:"Local variables must be initialized before use."},{q:"Which combines boolean conditions?",o:["+","&&","%","="],a:1,e:"&& is logical AND."}];
    var qi=0,selected=-1;
    function draw(){var q=qs[qi];document.getElementById("javaQuestion").textContent="Question "+(qi+1)+" of 5: "+q.q;document.getElementById("javaOptions").innerHTML=q.o.map(function(o,i){return '<label class="java-option"><input type="radio" name="javaOpt" value="'+i+'"> '+esc(o)+'</label>';}).join("");document.getElementById("javaFeedback").hidden=true;selected=-1;}
    document.getElementById("javaOptions").addEventListener("change",function(e){if(e.target.name==="javaOpt")selected=Number(e.target.value);});
    document.getElementById("javaCheck").addEventListener("click",function(){var q=qs[qi],f=document.getElementById("javaFeedback");f.hidden=false;f.className="feedback "+(selected===q.a?"ok":"bad");f.textContent=(selected===q.a?"Correct! ":"Try again. ")+q.e;});
    document.getElementById("javaNext").addEventListener("click",function(){qi=(qi+1)%qs.length;draw();});draw();
    document.getElementById("javaFinish").addEventListener("click",function(){var d=getDone(),m=findModule(mid);d[mid+"::"+m.topics[idx]]=true;save("sdetDoneV2",d);updateSidebar();document.getElementById("javaFinish").textContent="✓ Topic completed";});
  }

  function pageLesson(mid, idx) {
    setActiveNav("paths");
    var m = findModule(mid);
    idx = parseInt(idx, 10);
    if (!m || isNaN(idx) || idx < 0 || idx >= m.topics.length) {
      app.innerHTML = '<div class="card"><h2>Lesson not found</h2><p><a href="#/paths">Back to learning paths</a></p></div>';
      return;
    }
    var topic = m.topics[idx];
    save("sdetLastLesson", { moduleId: mid, moduleName: m.name, topic: topic, topicIndex: idx });
    var lesson = DATA.lessons[mid + "::" + topic];
    var done = isDone(mid, topic);

    var prev = idx > 0
      ? '<a href="#/lesson/' + mid + "/" + (idx - 1) + '"><small>← Previous lesson</small>' + esc(m.topics[idx - 1]) + "</a>"
      : '<span class="spacer"></span>';
    var next = idx < m.topics.length - 1
      ? '<a class="next" href="#/lesson/' + mid + "/" + (idx + 1) + '"><small>Next lesson →</small>' + esc(m.topics[idx + 1]) + "</a>"
      : '<span class="spacer"></span>';

    var toc, body;
    if (mid === "selenium" && idx === 0) {
      toc = '<div class="card toc"><h3>Selenium WebDriver</h3><p class="muted">Topic 1 of 13</p><strong>Selenium fundamentals</strong><p class="muted">Learn the architecture, setup and real automation flow.</p></div>';
      body = seleniumFundamentalsTabs();
    } else if (mid === "java" && idx === 0) {
      toc = '<div class="card toc"><h3>Core Java Programming</h3><p class="muted">Topic 1 of 17</p><strong>Java platform: JDK, JRE &amp; JVM</strong><p class="muted">Use the five tabs to learn, practise and revise.</p></div>';
      body = javaPlatformTabs();
    } else if (mid === "java" && idx === 1) {
      toc = '<div class="card toc"><h3>Java Fundamentals</h3><p class="muted">Topic 2 of 17</p><strong>Data Types, Variables and Operators</strong><p class="muted">Use the five tabs to learn, practise and revise.</p></div>';
      body = javaDataTypesTabs();
    } else if (lesson) {
      toc = '<div class="card toc"><h3>In this lesson</h3>' + SECTIONS.map(function (s) {
        return '<a href="#/lesson/' + mid + "/" + idx + '" data-scroll="sec-' + s[0] + '">' + s[1] + "</a>";
      }).join("") + "</div>";
      body = lessonBody(lesson);
    } else {
      toc = '<div class="card toc"><h3>Lesson outline</h3>' + SECTIONS.map(function (s) {
        return "<a>" + s[1] + "</a>";
      }).join("") + "</div>";
      body = '<div class="card pending-box"><div class="big">🛠️</div>' +
        "<h2>Detailed lesson in preparation</h2>" +
        '<p class="muted">This topic will get the full 12-section treatment — definition, why, how, syntax, Java code, ' +
        "framework example, execution flow, common mistakes, interview Q&amp;A (basic / intermediate / advanced), " +
        "practice, quick revision and a one-line answer. Content is being filled module by module in priority order: " +
        "Selenium, TestNG, Java, Framework, API, SQL, Cucumber, Testing, DSA, DevOps, Advanced.</p>" +
        '<p><a class="btn secondary" href="#/module/' + mid + '">Back to ' + esc(m.name) + " topics</a></p></div>";
    }

    app.innerHTML =
      '<p><a href="#/module/' + mid + '">← ' + esc(m.name) + "</a></p>" +
      '<div class="lesson-layout">' + toc +
      '<article class="card lesson"><div class="eyebrow">' + esc(m.name.toUpperCase()) +
      " · TOPIC " + (idx + 1) + " OF " + m.topics.length + (lesson ? " · DETAILED LESSON" : "") + "</div>" +
      "<h1>" + esc(topic) + "</h1>" + body +
      '<div class="lesson-actions">' +
      '<button class="btn" id="markDoneBtn">' + (done ? "✓ Completed (click to undo)" : "✓ Mark topic completed") + "</button>" +
      '<a class="btn secondary" href="#/module/' + mid + '">All ' + esc(m.name) + " topics</a></div>" +
      '<nav class="prev-next">' + prev + next + "</nav></article></div>";

    if (mid === "selenium" && idx === 0) bindSeleniumFundamentals(mid, idx);
    if (mid === "java" && idx === 0) bindJavaPlatformTabs(mid, idx);
    if (mid === "java" && idx === 1) bindJavaDataTabs(mid, idx);
    document.getElementById("markDoneBtn").addEventListener("click", function () {
      var d = getDone(), key = mid + "::" + topic;
      if (d[key]) delete d[key]; else d[key] = true;
      save("sdetDoneV2", d);
      updateSidebar();
      pageLesson(mid, idx);
    });
    document.querySelectorAll("[data-scroll]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var el = document.getElementById(a.dataset.scroll);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    window.scrollTo(0, 0);
  }

  function pageCoding() {
    setActiveNav("coding");
    app.innerHTML = '<div class="section-head"><div><h2>Coding practice</h2>' +
      "<p>Try each problem before opening the hint or solution. Explain time/space complexity aloud.</p></div></div>" +
      DATA.coding.map(function (c, i) {
        return '<div class="coding-item"><h3>' + (i + 1) + ". " + esc(c.title) + "</h3><p>" + esc(c.prompt) + "</p>" +
          "<details><summary>Hint</summary><p>" + esc(c.hint) + "</p></details>" +
          "<details><summary>Show one possible solution</summary><pre><code>" + esc(c.solution) + "</code></pre></details></div>";
      }).join("");
  }

  function pageAmazon() {
    setActiveNav("amazon");
    var a = DATA.amazon;
    app.innerHTML =
      '<section class="hero"><div class="eyebrow">END-TO-END AUTOMATION PROJECT</div>' +
      "<h1>Amazon E-commerce Automation</h1><p>" + esc(a.overview) + "</p>" +
      '<div class="hero-badges"><span>☕ Java</span><span>🌐 Selenium</span><span>🧪 TestNG</span><span>📊 Reports</span></div></section>' +
      '<div class="card lesson"><h2>Project structure</h2><p>' + esc(a.structure) + "</p>" +
      "<h2>Test scenarios</h2>" + listHtml(a.scenarios, true) +
      "<h2>Deliverables</h2>" + listHtml(a.deliverables, false) +
      '<div class="callout"><strong>Interview angle:</strong> dynamic XPath for product cards, explicit waits for results, ' +
      "price text parsing (₹, commas) to double for max/min and sort validation, DataProvider-driven search keywords, " +
      "ThreadLocal driver for parallel runs.</div></div>";
  }

  function pageQA() {
    setActiveNav("qa");
    app.innerHTML = '<div class="section-head"><div><h2>Interview Q&amp;A</h2>' +
      "<p>Concise answers — expand each with a practical example from your framework.</p></div></div>" +
      '<p><input type="text" id="qaSearch" placeholder="Search questions…" style="width:100%;max-width:520px"></p>' +
      '<div id="qaList"></div>';
    var list = document.getElementById("qaList");
    function render(q) {
      var items = DATA.qa.filter(function (x) {
        return (x[0] + " " + x[1]).toLowerCase().indexOf(q) !== -1;
      });
      list.innerHTML = items.length ? items.map(function (x) {
        return '<div class="qa-item"><h3>' + esc(x[0]) + "</h3><p>" + esc(x[1]) + "</p></div>";
      }).join("") : '<div class="card">No matching questions.</div>';
    }
    render("");
    document.getElementById("qaSearch").addEventListener("input", function (e) {
      render(e.target.value.toLowerCase());
    });
  }

  function pageQuiz() {
    setActiveNav("quiz");
    var answers = {};
    app.innerHTML = '<div class="section-head"><div><h2>Mock test</h2>' +
      "<p>" + DATA.quiz.length + " questions · choose one answer each, submit for score and explanations.</p></div></div>" +
      '<div class="card" id="quizArea"></div>';
    var area = document.getElementById("quizArea");
    area.innerHTML = DATA.quiz.map(function (q, i) {
      return '<div style="margin-bottom:22px"><h3>' + (i + 1) + ". " + esc(q.q) + "</h3>" +
        q.o.map(function (o, j) {
          return '<button class="quiz-opt" data-q="' + i + '" data-o="' + j + '">' +
            String.fromCharCode(65 + j) + ". " + esc(o) + "</button>";
        }).join("") + '<div id="fb-' + i + '"></div></div>';
    }).join("") +
      '<button class="btn" id="quizSubmit">Submit answers</button> ' +
      '<button class="btn ghost" id="quizRetry">Try again</button><div id="quizScore" style="margin-top:14px"></div>';
    area.querySelectorAll(".quiz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        answers[btn.dataset.q] = parseInt(btn.dataset.o, 10);
        area.querySelectorAll('[data-q="' + btn.dataset.q + '"]').forEach(function (b) {
          b.classList.toggle("selected", b === btn);
        });
      });
    });
    document.getElementById("quizRetry").addEventListener("click", pageQuiz);
    document.getElementById("quizSubmit").addEventListener("click", function () {
      if (Object.keys(answers).length < DATA.quiz.length) {
        document.getElementById("quizScore").innerHTML =
          '<div class="feedback bad">Please answer all ' + DATA.quiz.length + " questions first.</div>";
        return;
      }
      var score = 0;
      DATA.quiz.forEach(function (q, i) {
        var ok = answers[i] === q.a;
        if (ok) score++;
        document.getElementById("fb-" + i).innerHTML =
          '<div class="feedback ' + (ok ? "ok" : "bad") + '">' + (ok ? "Correct. " : "Not quite. ") + esc(q.e) + "</div>";
      });
      document.getElementById("quizScore").innerHTML =
        '<div class="feedback ' + (score >= DATA.quiz.length - 1 ? "ok" : "bad") + '"><strong>Your score: ' +
        score + "/" + DATA.quiz.length + "</strong> · " +
        (score === DATA.quiz.length ? "Excellent work!" : "Review the explanations and retry.") + "</div>";
    });
  }

  function pageDaily() {
    setActiveNav("daily");
    app.innerHTML = '<div class="section-head"><div><h2>Daily study plan</h2>' +
      "<p>Tick tasks as you complete them; progress is saved in this browser.</p></div></div>" +
      '<div class="dash-grid"><div>' + dailyHtml(false) + "</div>" +
      '<aside><div class="card"><h2>Weekly rotation</h2><ul>' +
      "<li>Mon — Selenium topic + code</li><li>Tue — TestNG topic + XML practice</li>" +
      "<li>Wed — Java + coding problems</li><li>Thu — Framework / Amazon project</li>" +
      "<li>Fri — API + SQL</li><li>Sat — Mock interview + quiz</li>" +
      "<li>Sun — Revision of the week's one-line answers</li></ul></div></aside></div>";
    bindDaily();
  }

  var CODE_TASKS = {
    duplicates: { label: "Duplicate characters", prompt: "Print duplicate characters in \"automation\".",
      code: "import java.util.*;\n\npublic class Practice {\n    public static void main(String[] args) {\n        String s = \"automation\";\n        // TODO: count frequency, print chars with count > 1\n    }\n}\n" },
    dropdown: { label: "Custom dropdown", prompt: "Open a custom dropdown, wait for options, click \"India\".",
      code: "import org.openqa.selenium.*;\nimport org.openqa.selenium.chrome.ChromeDriver;\nimport org.openqa.selenium.support.ui.*;\nimport java.time.Duration;\nimport java.util.List;\n\npublic class Practice {\n    public static void main(String[] args) {\n        WebDriver driver = new ChromeDriver();\n        // TODO: click dropdown, wait options, loop, click India\n        driver.quit();\n    }\n}\n" },
    prices: { label: "Max price from list", prompt: "Collect price elements, parse to double, print maximum.",
      code: "import org.openqa.selenium.*;\nimport java.util.List;\n\npublic class Practice {\n    // TODO: findElements price locator, clean text, parse, track max\n}\n" }
  };

  function pageWorkspace() {
    setActiveNav("workspace");
    app.innerHTML = '<div class="section-head"><div><h2>Java code workspace</h2>' +
      "<p>Draft, edit and copy Java solutions. This is a practice editor — it does not compile or run Java in the browser; use Eclipse/IntelliJ to execute.</p></div></div>" +
      '<div class="card"><p><select id="codeTask">' +
      Object.keys(CODE_TASKS).map(function (k) {
        return '<option value="' + k + '">' + esc(CODE_TASKS[k].label) + "</option>";
      }).join("") + '</select></p><p class="muted" id="codePrompt"></p>' +
      '<textarea class="code-editor" id="codeEditor" spellcheck="false"></textarea>' +
      '<p style="margin-top:12px"><button class="btn" id="copyCode">Copy code</button> ' +
      '<span class="muted" id="copyStatus"></span></p></div>';
    var sel = document.getElementById("codeTask");
    function loadTask() {
      var t = CODE_TASKS[sel.value];
      document.getElementById("codePrompt").textContent = t.prompt;
      document.getElementById("codeEditor").value =
        load("sdetCode_" + sel.value, t.code);
    }
    sel.addEventListener("change", loadTask);
    document.getElementById("codeEditor").addEventListener("input", function (e) {
      save("sdetCode_" + sel.value, e.target.value);
    });
    document.getElementById("copyCode").addEventListener("click", function () {
      var editor = document.getElementById("codeEditor");
      var done = function () { document.getElementById("copyStatus").textContent = "Code copied."; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(editor.value).then(done, function () {
          editor.select(); document.getElementById("copyStatus").textContent = "Press Ctrl+C to copy.";
        });
      } else { editor.select(); document.getElementById("copyStatus").textContent = "Press Ctrl+C to copy."; }
    });
    loadTask();
  }

  var mockIndex = 0;
  function pageMock() {
    setActiveNav("mock");
    var q = DATA.mock[mockIndex];
    var ratings = load("sdetMockRatingsV2", {});
    app.innerHTML = '<div class="section-head"><div><h2>Mock interview</h2>' +
      "<p>Answer aloud first (1–2 minutes), then reveal the checklist and rate yourself.</p></div>" +
      '<span class="tag">Question ' + (mockIndex + 1) + " of " + DATA.mock.length + "</span></div>" +
      '<div class="card"><span class="tag">' + esc(q.topic) + "</span>" +
      '<h2 style="margin-top:12px">' + esc(q.q) + "</h2>" +
      '<button class="btn secondary" id="revealBtn">Reveal answer checklist</button>' +
      '<div id="mockPoints" hidden><p><strong>Points a strong answer should cover:</strong></p>' +
      listHtml(q.points, false) + "</div>" +
      "<h3>How would you rate your answer?</h3>" +
      '<div class="rating-row">' +
      ["Needs revision", "Good", "Strong"].map(function (r) {
        return '<button class="btn ' + (ratings[mockIndex] === r ? "" : "ghost") + '" data-rate="' + r + '">' + r + "</button>";
      }).join("") + '</div><p class="muted" id="mockRating">' +
      (ratings[mockIndex] ? "Self-rating saved: " + esc(ratings[mockIndex]) : "") + "</p>" +
      '<div class="lesson-actions"><button class="btn ghost" id="mockPrev">← Previous</button>' +
      '<button class="btn" id="mockNext">' + (mockIndex === DATA.mock.length - 1 ? "Restart interview" : "Next question →") + "</button></div></div>";
    document.getElementById("revealBtn").addEventListener("click", function () {
      document.getElementById("mockPoints").hidden = false;
    });
    document.querySelectorAll("[data-rate]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var r = load("sdetMockRatingsV2", {});
        r[mockIndex] = btn.dataset.rate;
        save("sdetMockRatingsV2", r);
        pageMock();
      });
    });
    document.getElementById("mockPrev").addEventListener("click", function () {
      mockIndex = (mockIndex - 1 + DATA.mock.length) % DATA.mock.length; pageMock();
    });
    document.getElementById("mockNext").addEventListener("click", function () {
      mockIndex = (mockIndex + 1) % DATA.mock.length; pageMock();
    });
  }

  function pageProgress() {
    setActiveNav("progress");
    var total = totalTopics(), done = doneCount(), pct = Math.round(done / total * 100);
    app.innerHTML = '<div class="section-head"><div><h2>My progress</h2>' +
      "<p>Stored in this browser on this device (localStorage).</p></div>" +
      '<button class="btn ghost" id="resetProgress">Reset progress</button></div>' +
      '<div class="card"><div class="progress-overview">' +
      '<div class="ring big" style="--p:' + pct + '"><span>' + pct + '%</span></div>' +
      "<div><strong>" + done + " of " + total + " topics completed</strong>" +
      '<p class="muted">' + detailedCount() + " detailed lessons available · " +
      (total - detailedCount()) + " in preparation</p></div></div>" +
      DATA.modules.map(function (m) {
        var d = moduleDone(m), p = Math.round(d / m.topics.length * 100);
        return '<div class="progress-row"><span>' + m.icon + " <strong>" + esc(m.name) + "</strong></span>" +
          '<span class="bar"><i style="width:' + p + '%"></i></span><span class="muted">' + d + "/" + m.topics.length + "</span></div>";
      }).join("") + "</div>";
    document.getElementById("resetProgress").addEventListener("click", function () {
      if (window.confirm("Reset all topic completion saved in this browser?")) {
        save("sdetDoneV2", {});
        updateSidebar();
        pageProgress();
      }
    });
  }

  /* ---------- search across all topics ---------- */
  function initSearch() {
    var input = document.getElementById("globalSearch");
    var box = document.getElementById("searchResults");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      if (q.length < 2) { box.hidden = true; box.innerHTML = ""; return; }
      var hits = [];
      DATA.modules.forEach(function (m) {
        m.topics.forEach(function (t, i) {
          if ((t + " " + m.name).toLowerCase().indexOf(q) !== -1) {
            hits.push({ m: m, t: t, i: i });
          }
        });
      });
      box.innerHTML = hits.length ? hits.slice(0, 12).map(function (h) {
        return '<a href="#/lesson/' + h.m.id + "/" + h.i + '">' + esc(h.t) +
          "<small>" + esc(h.m.name) + (hasLesson(h.m.id, h.t) ? " · detailed lesson" : " · in preparation") + "</small></a>";
      }).join("") : '<a>No topics match "' + esc(input.value) + '"</a>';
      box.hidden = false;
    });
    box.addEventListener("click", function () { box.hidden = true; input.value = ""; });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search-wrap")) box.hidden = true;
    });
  }

  /* ---------- router (hash-based: Back/Forward work natively) ---------- */
  function route() {
    var hash = window.location.hash || "#/";
    var parts = hash.replace(/^#\//, "").split("/");
    var page = parts[0] || "";
    closeSidebar();
    if (page === "") pageDashboard();
    else if (page === "paths") pagePaths();
    else if (page === "module") pageModule(parts[1]);
    else if (page === "lesson") pageLesson(parts[1], parts[2]);
    else if (page === "coding") pageCoding();
    else if (page === "amazon") pageAmazon();
    else if (page === "qa") pageQA();
    else if (page === "quiz") pageQuiz();
    else if (page === "daily") pageDaily();
    else if (page === "workspace") pageWorkspace();
    else if (page === "mock") pageMock();
    else if (page === "progress") pageProgress();
    else pageDashboard();
    updateSidebar();
  }

  /* ---------- mobile sidebar ---------- */
  var sidebar = document.getElementById("sidebar"), scrim = document.getElementById("scrim");
  function closeSidebar() { sidebar.classList.remove("open"); scrim.classList.remove("show"); }
  document.getElementById("menuBtn").addEventListener("click", function () {
    sidebar.classList.toggle("open");
    scrim.classList.toggle("show", sidebar.classList.contains("open"));
  });
  scrim.addEventListener("click", closeSidebar);

  window.addEventListener("hashchange", route);
  initSearch();
  route();
})();