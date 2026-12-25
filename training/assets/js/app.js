/* PartPulse training portal: hash routing, EN/BG, light/dark, progress in localStorage.
   No network requests, no tracking. */
(function () {
  'use strict';

  var C = window.PP_CONTENT;
  var root = document.documentElement;
  var main = document.getElementById('main');
  var live = document.getElementById('live');

  var UI = {
    brandSub: ['Training', 'Обучение'],
    skip: ['Skip to content', 'Към съдържанието'],
    settings: ['Settings', 'Настройки'],
    language: ['Language', 'Език'],
    darkTheme: ['Dark theme', 'Тъмна тема'],
    dashboard: ['Dashboard', 'Начало'],
    breadcrumb: ['Breadcrumb', 'Навигация'],
    welcome: ['Learn PartPulse, one short lesson at a time', 'Научете PartPulse с кратки уроци'],
    welcomeText: ['Each lesson has a few short sections, one task to try in the app and a two-question quiz. Your progress stays in this browser.',
      'Всеки урок има няколко кратки раздела, една задача в приложението и тест с два въпроса. Напредъкът се пази само в този браузър.'],
    progress: ['Overall progress', 'Общ напредък'],
    done: ['{d} of {t} lessons completed', 'Завършени {d} от {t} урока'],
    doneShort: ['{d} of {t}', '{d} от {t}'],
    start: ['Start the first lesson', 'Започнете първия урок'],
    resume: ['Continue', 'Продължете'],
    allDone: ['All lessons completed. You can open any lesson to repeat it.', 'Всички уроци са завършени. Може да отворите всеки, за да го преговорите.'],
    paths: ['Choose your role', 'Изберете своята роля'],
    pathsText: ['A suggested order of lessons for your work.', 'Препоръчителен ред на уроците според работата ви.'],
    courses: ['Courses', 'Курсове'],
    lessonsN: ['{n} lessons', '{n} урока'],
    mins: ['{n} min', '{n} мин'],
    minsAbout: ['About {n} min', 'Около {n} мин'],
    module: ['Module {n}', 'Модул {n}'],
    lessonOf: ['Lesson {n} of {t}', 'Урок {n} от {t}'],
    completed: ['Completed', 'Завършен'],
    notDone: ['Not completed', 'Незавършен'],
    score: ['Quiz {s}/2', 'Тест {s}/2'],
    openCourse: ['Open course', 'Към курса'],
    rolePath: ['Role path', 'Път по роля'],
    lessonsInCourse: ['Lessons in this course', 'Уроци в курса'],
    task: ['Try it in the app', 'Опитайте в приложението'],
    taskNote: ['Practise on a training or test installation. If you only have the live system, stop before saving or sending anything.',
      'Упражнявайте се в учебна или тестова инсталация. Ако имате само реалната система, спрете, преди да запишете или изпратите нещо.'],
    tried: ['I have tried this', 'Опитах задачата'],
    quiz: ['Check your understanding', 'Проверете наученото'],
    quizText: ['Answer both questions to complete the lesson.', 'Отговорете и на двата въпроса, за да завършите урока.'],
    question: ['Question {n}', 'Въпрос {n}'],
    check: ['Check answers', 'Провери отговорите'],
    retry: ['Try again', 'Опитайте пак'],
    needBoth: ['Please answer both questions first.', 'Първо отговорете и на двата въпроса.'],
    right: ['Correct.', 'Вярно.'],
    wrong: ['Not quite. Read the lesson again and retry.', 'Не е точно. Прегледайте урока и опитайте пак.'],
    result: ['{s} of 2 correct. Lesson completed.', '{s} от 2 верни. Урокът е завършен.'],
    lastResult: ['You have completed this lesson (best result {s} of 2). You can take the quiz again.',
      'Завършили сте урока (най-добър резултат {s} от 2). Може да решите теста отново.'],
    prev: ['Previous lesson', 'Предишен урок'],
    next: ['Next lesson', 'Следващ урок'],
    backCourse: ['Back to the course', 'Обратно към курса'],
    demo: ['Demonstration data', 'Демонстрационни данни'],
    diagram: ['Diagram', 'Схема'],
    example: ['Example', 'Пример'],
    drawing: ['Manufacturer drawing', 'Чертеж на производителя'],
    enlarge: ['Enlarge image', 'Увеличи изображението'],
    bgUi: ['The screen shows the Bulgarian interface.', ''],
    close: ['Close', 'Затвори'],
    cancel: ['Cancel', 'Отказ'],
    reset: ['Reset progress', 'Нулиране на напредъка'],
    resetTitle: ['Reset all progress?', 'Да се нулира ли напредъкът?'],
    resetText: ['Completed lessons, quiz results and task marks in this browser will be removed. Language and theme stay as they are.',
      'Завършените уроци, резултатите от тестовете и отметките за задачи в този браузър ще бъдат изтрити. Езикът и темата остават.'],
    resetDone: ['Progress has been reset.', 'Напредъкът е нулиран.'],
    notFound: ['Page not found', 'Страницата не е намерена'],
    notFoundText: ['This address does not match any course or lesson.', 'Този адрес не отговаря на курс или урок.'],
    footNote: ['PartPulse training. No login and no tracking. Screens show demonstration data.', 'Обучение за PartPulse. Без вход и без проследяване. Екраните са с демонстрационни данни.'],
    site: ['Back to partpulse.eu', 'Към partpulse.eu'],
    noStore: ['This browser does not allow saving, so progress will be lost when you close the page.', 'Браузърът не позволява запис и напредъкът ще се загуби при затваряне на страницата.'],
    partNumber: ['Part number', 'Номер на частта'],
    partName: ['Name in the catalogue', 'Име в каталога'],
    maker: ['Manufacturer', 'Производител'],
    searchable: ['You can search for', 'Може да търсите'],
    oneCode: ['One code', 'Един код']
  };

  /* ---------- storage ---------- */
  var KEY = 'pp-training-progress-v1';
  var canStore = true;
  function read(key) { try { return localStorage.getItem(key); } catch (e) { canStore = false; return null; } }
  function write(key, value) { try { localStorage.setItem(key, value); } catch (e) { canStore = false; } }

  function loadProgress() {
    var p;
    try { p = JSON.parse(read(KEY)); } catch (e) { p = null; }
    var clean = { lessons: {}, last: null };
    if (p && typeof p === 'object' && p.lessons && typeof p.lessons === 'object') {
      Object.keys(p.lessons).forEach(function (id) {
        if (C.lessons.hasOwnProperty(id) && p.lessons[id] && typeof p.lessons[id] === 'object') clean.lessons[id] = p.lessons[id];
      });
      if (C.lessons.hasOwnProperty(p.last)) clean.last = p.last;
    }
    return clean;
  }
  var progress = loadProgress();
  function save() { write(KEY, JSON.stringify(progress)); }
  function rec(id) { return progress.lessons[id] || {}; }
  function setRec(id, patch) { progress.lessons[id] = Object.assign({}, progress.lessons[id], patch); save(); }

  var savedLang = read('pp-training-lang');
  var queryLang = null;
  try { queryLang = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
  if (queryLang === 'bg' || queryLang === 'en') {
    savedLang = queryLang;
    write('pp-training-lang', queryLang);
  }
  var lang = savedLang === 'bg' || savedLang === 'en' ? savedLang
    : ((navigator.language || '').toLowerCase().indexOf('bg') === 0 ? 'bg' : 'en');
  function li() { return lang === 'bg' ? 1 : 0; }
  function tx(pair) { return pair[li()]; }
  function t(key, vars) {
    var s = UI[key][li()];
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }

  /* Quiz selections are kept in memory so a language switch does not clear them. */
  var quizState = {};

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function courseOf(lessonId) {
    return C.courses.filter(function (c) { return courseLessons(c).indexOf(lessonId) !== -1; })[0];
  }
  function courseLessons(course) {
    return course.modules.reduce(function (all, m) { return all.concat(m.lessons); }, []);
  }
  var allLessons = C.courses.reduce(function (all, c) { return all.concat(courseLessons(c)); }, []);
  function doneCount(ids) { return ids.filter(function (id) { return rec(id).done; }).length; }
  function minutes(ids) { return ids.reduce(function (n, id) { return n + C.lessons[id].mins; }, 0); }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function lessonHref(id, pathId) { return '#/lesson/' + id + (pathId ? '/' + pathId : ''); }

  function bar(ids, label) {
    var d = doneCount(ids);
    return '<div class="meter"><progress max="' + ids.length + '" value="' + d + '" aria-label="' + esc(label) + '">' + d + '/' + ids.length + '</progress>' +
      '<span class="meter__n">' + esc(t('doneShort', { d: d, t: ids.length })) + '</span></div>';
  }
  function statusMark(id) {
    var r = rec(id);
    return '<span class="status' + (r.done ? ' status--done' : '') + '"><span class="status__box" aria-hidden="true"></span>' +
      esc(r.done ? t('completed') : t('notDone')) + (r.done ? ' · ' + esc(t('score', { s: r.best })) : '') + '</span>';
  }
  function crumbs(items) {
    return '<nav class="crumbs" aria-label="' + esc(t('breadcrumb')) + '"><ol>' + items.map(function (it) {
      return '<li>' + (it[1] ? '<a href="' + it[1] + '">' + esc(it[0]) + '</a>' : '<span aria-current="page">' + esc(it[0]) + '</span>') + '</li>';
    }).join('') + '</ol></nav>';
  }
  function lessonRows(ids, opts) {
    return '<ol class="rows">' + ids.map(function (id, i) {
      var l = C.lessons[id];
      var course = courseOf(id);
      return '<li><a class="row" href="' + lessonHref(id, opts.pathId) + '">' +
        '<span class="row__n">' + String((opts.from || 0) + i + 1).padStart(2, '0') + '</span>' +
        '<span class="row__body"><span class="row__title">' + esc(tx(l.title)) + '</span>' +
        '<span class="row__sub">' + (opts.showCourse ? esc(tx(course.title)) + ' · ' : '') + esc(tx(l.lead)) + '</span></span>' +
        '<span class="row__meta"><span class="row__min">' + esc(t('mins', { n: l.mins })) + '</span>' + statusMark(id) + '</span></a></li>';
    }).join('') + '</ol>';
  }

  /* ---------- views ---------- */
  function viewDashboard() {
    var d = doneCount(allLessons);
    var next = progress.last && !rec(progress.last).done ? progress.last
      : allLessons.filter(function (id) { return !rec(id).done; })[0];
    var cont = next
      ? '<a class="btn btn--primary" href="' + lessonHref(next) + '">' + esc(d || progress.last ? t('resume') : t('start')) + '</a>' +
        '<span class="hero__next">' + esc(tx(C.lessons[next].title)) + '</span>'
      : '<p>' + esc(t('allDone')) + '</p>';

    var html = '<section class="hero">' +
      '<div><h1 tabindex="-1">' + esc(t('welcome')) + '</h1><p class="lead">' + esc(t('welcomeText')) + '</p>' +
      '<div class="hero__cta">' + cont + '</div></div>' +
      '<div class="hero__gauge"><h2 class="label">' + esc(t('progress')) + '</h2>' +
      '<p class="bignum"><span>' + d + '</span><small>/ ' + allLessons.length + '</small></p>' +
      '<progress max="' + allLessons.length + '" value="' + d + '" aria-label="' + esc(t('progress')) + '"></progress>' +
      '<p class="muted">' + esc(t('done', { d: d, t: allLessons.length })) + '</p></div></section>';

    if (!canStore) html += '<p class="notice">' + esc(t('noStore')) + '</p>';

    html += '<section class="block" aria-labelledby="hCourses"><div class="block__head"><h2 id="hCourses">' + esc(t('courses')) + '</h2></div><ul class="courses">' +
      C.courses.map(function (c) {
        var ids = courseLessons(c);
        return '<li class="course"><span class="tag">' + c.code + '</span>' +
          '<div class="course__body"><h3><a href="#/course/' + c.id + '">' + esc(tx(c.title)) + '</a></h3>' +
          '<p>' + esc(tx(c.desc)) + '</p><p class="meta">' + esc(tx(c.who)) + ' · ' + esc(t('lessonsN', { n: ids.length })) + ' · ' + esc(t('minsAbout', { n: minutes(ids) })) + '</p></div>' +
          bar(ids, tx(c.title)) + '</li>';
      }).join('') + '</ul></section>';

    html += '<section class="block" aria-labelledby="hPaths"><div class="block__head"><h2 id="hPaths">' + esc(t('paths')) + '</h2><p>' + esc(t('pathsText')) + '</p></div><ul class="paths">' +
      C.paths.map(function (p) {
        return '<li><a class="path" href="#/path/' + p.id + '"><span class="path__title">' + esc(tx(p.title)) + '</span>' +
          '<span class="path__desc">' + esc(tx(p.desc)) + '</span>' +
          '<span class="meta">' + esc(t('doneShort', { d: doneCount(p.lessons), t: p.lessons.length })) + ' · ' + esc(t('mins', { n: minutes(p.lessons) })) + '</span></a></li>';
      }).join('') + '</ul></section>';

    html += '<p class="resetline"><button type="button" class="btn btn--ghost" id="resetBtn">' + esc(t('reset')) + '</button></p>';
    return { title: t('dashboard'), html: html };
  }

  function pageHead(label, title, desc, meta, ids) {
    return '<header class="pagehead"><p class="label">' + esc(label) + '</p><h1 tabindex="-1">' + esc(title) + '</h1>' +
      '<p class="lead">' + esc(desc) + '</p><p class="meta">' + meta + '</p>' + bar(ids, title) + '</header>';
  }

  function viewCourse(course) {
    var ids = courseLessons(course);
    var n = 0;
    var html = crumbs([[t('dashboard'), '#/'], [tx(course.title)]]) +
      pageHead(course.code, tx(course.title), tx(course.desc),
        esc(tx(course.who)) + ' · ' + esc(t('lessonsN', { n: ids.length })) + ' · ' + esc(t('minsAbout', { n: minutes(ids) })), ids);
    course.modules.forEach(function (m, i) {
      html += '<section class="module"><h2><span class="label">' + esc(t('module', { n: i + 1 })) + '</span> ' + esc(tx(m.title)) + '</h2>' +
        lessonRows(m.lessons, { from: n }) + '</section>';
      n += m.lessons.length;
    });
    return { title: tx(course.title), html: html };
  }

  function viewPath(path) {
    var html = crumbs([[t('dashboard'), '#/'], [tx(path.title)]]) +
      pageHead(t('rolePath'), tx(path.title), tx(path.desc),
        esc(t('lessonsN', { n: path.lessons.length })) + ' · ' + esc(t('minsAbout', { n: minutes(path.lessons) })), path.lessons) +
      lessonRows(path.lessons, { showCourse: true, pathId: path.id });
    return { title: tx(path.title), html: html };
  }

  function figure(fig) {
    var cap = tx(fig.cap);
    if (fig.type === 'img') {
      var label = fig.drawing ? t('drawing') : t('demo');
      var extra = fig.bgUi && lang === 'en' ? ' ' + t('bgUi') : '';
      return '<figure class="shot' + (fig.phone ? ' shot--phone' : '') + (fig.narrow ? ' shot--narrow' : '') + (fig.drawing ? ' shot--drawing' : '') + '">' +
        '<div class="shot__bar"><span class="label">' + esc(label) + '</span><span class="shot__hint" aria-hidden="true">' + esc(t('enlarge')) + '</span></div>' +
        '<button type="button" class="shot__open" data-src="' + fig.src + '" data-cap="' + esc(cap) + '" aria-label="' + esc(t('enlarge') + ': ' + cap) + '">' +
        '<img src="' + fig.src + '" width="' + fig.w + '" height="' + fig.h + '" alt="' + esc(cap) + '" loading="lazy" decoding="async"></button>' +
        '<figcaption>' + esc(cap + extra) + '</figcaption></figure>';
    }
    if (fig.type === 'flow') {
      return '<figure class="diagram"><figcaption><span class="label">' + esc(t('diagram')) + '</span> ' + esc(cap) + '</figcaption><ol class="flow">' +
        fig.steps.map(function (s, i) { return '<li><span class="flow__n">' + (i + 1) + '</span><span>' + esc(tx(s)) + '</span></li>'; }).join('') +
        '</ol></figure>';
    }
    if (fig.type === 'codes') {
      return '<figure class="diagram"><figcaption><span class="label">' + esc(t('diagram')) + '</span> ' + esc(cap) + '</figcaption>' +
        '<div class="codes"><div class="codes__key"><span class="label">' + esc(t('oneCode')) + '</span><strong>100263</strong></div>' +
        '<dl><div><dt>' + esc(t('partNumber')) + '</dt><dd>100263</dd></div>' +
        '<div><dt>' + esc(t('partName')) + '</dt><dd lang="bg">Държач Глави Принтери 100263 markem ENM6206</dd></div>' +
        '<div><dt>' + esc(t('maker')) + '</dt><dd>Markem-Imaje</dd></div>' +
        '<div><dt>' + esc(t('searchable')) + '</dt><dd class="chips"><span>100263</span><span>markem</span><span>ENM6206</span></dd></div></dl></div></figure>';
    }
    return '<figure class="diagram"><figcaption><span class="label">' + esc(t('example')) + '</span> ' + esc(cap) + '</figcaption>' +
      '<div class="tablewrap" tabindex="0" role="region" aria-label="' + esc(cap) + '"><table><thead><tr>' +
      fig.head.map(function (h) { return '<th scope="col">' + esc(tx(h)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      fig.rows.map(function (r) {
        return '<tr>' + r.map(function (cell, i) {
          var v = Array.isArray(cell) ? tx(cell) : cell;
          return i === 0 ? '<th scope="row">' + esc(v) + '</th>' : '<td>' + esc(v) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div></figure>';
  }

  function quizHtml(id) {
    var l = C.lessons[id];
    var st = quizState[id] || { picks: [null, null], checked: false };
    var r = rec(id);
    var html = '<section class="quiz" aria-labelledby="hQuiz"><h2 id="hQuiz">' + esc(t('quiz')) + '</h2>' +
      '<p class="muted">' + esc(r.done && !st.checked ? t('lastResult', { s: r.best }) : t('quizText')) + '</p><form id="quizForm" novalidate>';
    l.quiz.forEach(function (item, qi) {
      var ok = st.picks[qi] === item.a;
      html += '<fieldset' + (st.checked ? ' class="' + (ok ? 'is-right' : 'is-wrong') + '"' : '') + (st.checked ? ' aria-describedby="fb' + qi + '"' : '') + '>' +
        '<legend><span class="label">' + esc(t('question', { n: qi + 1 })) + '</span>' + esc(tx(item.q)) + '</legend>';
      item.o.forEach(function (opt, oi) {
        html += '<label class="opt"><input type="radio" name="q' + qi + '" value="' + oi + '"' +
          (st.picks[qi] === oi ? ' checked' : '') + (st.checked ? ' disabled' : '') + '><span>' + esc(tx(opt)) + '</span></label>';
      });
      if (st.checked) {
        html += '<p class="feedback" id="fb' + qi + '"><strong>' + esc(ok ? t('right') : t('wrong')) + '</strong>' + (ok ? ' ' + esc(tx(item.why)) : '') + '</p>';
      }
      html += '</fieldset>';
    });
    if (st.checked) {
      var score = l.quiz.filter(function (item, qi) { return st.picks[qi] === item.a; }).length;
      html += '<p class="result" id="quizResult" tabindex="-1">' + esc(t('result', { s: score })) + '</p>' +
        '<button type="button" class="btn btn--ghost" id="retryBtn">' + esc(t('retry')) + '</button>';
    } else {
      html += '<p class="quiz__msg" id="quizMsg" role="alert"></p><button type="submit" class="btn btn--primary">' + esc(t('check')) + '</button>';
    }
    return html + '</form></section>';
  }

  function viewLesson(id, path) {
    var l = C.lessons[id];
    var course = courseOf(id);
    var seq = path ? path.lessons : courseLessons(course);
    var i = seq.indexOf(id);
    var listName = path ? tx(path.title) : tx(course.title);
    var listHref = path ? '#/path/' + path.id : '#/course/' + course.id;
    var pid = path ? path.id : '';

    var aside = '<aside class="outline" aria-label="' + esc(t('lessonsInCourse')) + '"><p class="label">' + esc(listName) + '</p><ol>' +
      seq.map(function (sid) {
        return '<li><a href="' + lessonHref(sid, pid) + '"' + (sid === id ? ' aria-current="page"' : '') + '>' +
          '<span class="status__box' + (rec(sid).done ? ' is-done' : '') + '" aria-hidden="true"></span><span>' + esc(tx(C.lessons[sid].title)) +
          (rec(sid).done ? '<span class="sr"> (' + esc(t('completed')) + ')</span>' : '') + '</span></a></li>';
      }).join('') + '</ol></aside>';

    var body = '<article class="lesson"><header class="pagehead"><p class="label">' + course.code + ' · ' + esc(t('lessonOf', { n: i + 1, t: seq.length })) + '</p>' +
      '<h1 tabindex="-1">' + esc(tx(l.title)) + '</h1><p class="lead">' + esc(tx(l.lead)) + '</p>' +
      '<p class="meta">' + esc(t('minsAbout', { n: l.mins })) + ' · <span id="lessonStatus">' + statusMark(id) + '</span></p></header>';

    l.sections.forEach(function (s, si) {
      body += '<section class="part"><h2><span class="part__n" aria-hidden="true">' + (si + 1) + '</span>' + esc(tx(s.h)) + '</h2><p>' + esc(tx(s.p)) + '</p>' +
        (s.fig ? figure(s.fig) : '') + '</section>';
    });

    body += '<section class="task" aria-labelledby="hTask"><h2 id="hTask">' + esc(t('task')) + '</h2><ol>' +
      l.task.map(function (s) { return '<li>' + esc(tx(s)) + '</li>'; }).join('') + '</ol>' +
      '<p class="task__note">' + esc(t('taskNote')) + '</p>' +
      '<label class="opt opt--check"><input type="checkbox" id="triedBox"' + (rec(id).tried ? ' checked' : '') + '><span>' + esc(t('tried')) + '</span></label></section>';

    body += '<div id="quizSlot">' + quizHtml(id) + '</div>';

    body += '<nav class="pager" aria-label="' + esc(t('lessonsInCourse')) + '">' +
      (i > 0 ? '<a class="btn btn--ghost" href="' + lessonHref(seq[i - 1], pid) + '"><span aria-hidden="true">←</span> ' + esc(t('prev')) + '</a>' : '<span></span>') +
      (i < seq.length - 1 ? '<a class="btn btn--ghost" href="' + lessonHref(seq[i + 1], pid) + '">' + esc(t('next')) + ' <span aria-hidden="true">→</span></a>'
        : '<a class="btn btn--ghost" href="' + listHref + '">' + esc(t('backCourse')) + '</a>') +
      '</nav></article>';

    return { title: tx(l.title), html: crumbs([[t('dashboard'), '#/'], [listName, listHref], [tx(l.title)]]) + '<div class="split">' + aside + body + '</div>' };
  }

  function viewMissing() {
    return { title: t('notFound'), html: '<header class="pagehead"><h1 tabindex="-1">' + esc(t('notFound')) + '</h1><p class="lead">' + esc(t('notFoundText')) + '</p>' +
      '<p><a class="btn btn--primary" href="#/">' + esc(t('dashboard')) + '</a></p></header>' };
  }

  /* ---------- router ---------- */
  var current = { kind: 'home', id: null };
  function resolve() {
    var parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (!parts.length) return { kind: 'home', view: viewDashboard };
    var kind = parts[0], id = parts[1];
    if (kind === 'course' && byId(C.courses, id)) return { kind: kind, id: id, view: function () { return viewCourse(byId(C.courses, id)); } };
    if (kind === 'path' && byId(C.paths, id)) return { kind: kind, id: id, view: function () { return viewPath(byId(C.paths, id)); } };
    if (kind === 'lesson' && C.lessons.hasOwnProperty(id)) {
      var path = byId(C.paths, parts[2]);
      if (path && path.lessons.indexOf(id) === -1) path = null;
      return { kind: kind, id: id, view: function () { return viewLesson(id, path); } };
    }
    return { kind: 'missing', view: viewMissing };
  }

  function chrome() {
    root.lang = lang;
    document.getElementById('brandSub').textContent = t('brandSub');
    document.getElementById('skip').textContent = t('skip');
    document.getElementById('tools').setAttribute('aria-label', t('settings'));
    document.getElementById('langGroup').setAttribute('aria-label', t('language'));
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    var tb = document.getElementById('themeBtn');
    tb.setAttribute('aria-label', t('darkTheme'));
    tb.title = t('darkTheme');
    tb.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
    document.getElementById('footNote').textContent = t('footNote');
    var siteHref = lang === 'bg' ? 'https://partpulse.eu/bg/' : 'https://partpulse.eu/';
    document.getElementById('siteFoot').textContent = t('site');
    document.getElementById('siteFoot').href = siteHref;
    document.getElementById('siteTop').href = siteHref;
    document.getElementById('siteTop').setAttribute('aria-label', t('site'));
    document.querySelector('#shotDlg [data-close]').textContent = t('close');
    document.getElementById('resetTitle').textContent = t('resetTitle');
    document.getElementById('resetText').textContent = t('resetText');
    document.querySelector('#resetDlg [data-close]').textContent = t('cancel');
    document.getElementById('resetYes').textContent = t('reset');
  }

  function render(opts) {
    opts = opts || {};
    var route = resolve();
    if (route.kind === 'lesson') {
      if (current.id !== route.id && !opts.keep) delete quizState[route.id];
      progress.last = route.id;
      save();
    }
    current = route;
    chrome();
    var view = route.view();
    main.innerHTML = view.html;
    document.title = view.title + ' · PartPulse ' + t('brandSub');
    if (opts.focus) {
      window.scrollTo(0, 0);
      var h = main.querySelector('h1');
      if (h) h.focus({ preventScroll: true });
    }
  }

  /* ---------- events ---------- */
  window.addEventListener('hashchange', function () {
    document.querySelectorAll('dialog[open]').forEach(function (d) { d.close(); });
    render({ focus: true });
  });

  document.getElementById('skip').addEventListener('click', function (e) {
    e.preventDefault();
    main.focus();
    main.scrollIntoView();
  });

  document.getElementById('langGroup').addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (!b || b.getAttribute('data-lang') === lang) return;
    lang = b.getAttribute('data-lang');
    write('pp-training-lang', lang);
    var y = window.scrollY;
    render({ keep: true });
    window.scrollTo(0, y);
  });

  document.getElementById('themeBtn').addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') !== 'dark';
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    write('pp-training-theme', dark ? 'dark' : 'light');
    this.setAttribute('aria-pressed', String(dark));
  });

  main.addEventListener('change', function (e) {
    if (current.kind !== 'lesson') return;
    if (e.target.id === 'triedBox') { setRec(current.id, { tried: e.target.checked }); return; }
    var m = /^q(\d)$/.exec(e.target.name || '');
    if (m) {
      var st = quizState[current.id] || (quizState[current.id] = { picks: [null, null], checked: false });
      st.picks[+m[1]] = +e.target.value;
      var msg = document.getElementById('quizMsg');
      if (msg) msg.textContent = '';
    }
  });

  main.addEventListener('submit', function (e) {
    e.preventDefault();
    if (current.kind !== 'lesson') return;
    var id = current.id;
    var st = quizState[id] || (quizState[id] = { picks: [null, null], checked: false });
    if (st.picks[0] === null || st.picks[1] === null) {
      document.getElementById('quizMsg').textContent = t('needBoth');
      var missing = main.querySelector('input[name="q' + (st.picks[0] === null ? 0 : 1) + '"]');
      if (missing) missing.focus();
      return;
    }
    st.checked = true;
    var score = C.lessons[id].quiz.filter(function (item, qi) { return st.picks[qi] === item.a; }).length;
    setRec(id, { done: true, best: Math.max(score, rec(id).best || 0) });
    render({ keep: true });
    var res = document.getElementById('quizResult');
    res.focus({ preventScroll: true });
    res.scrollIntoView({ block: 'center' });
  });

  main.addEventListener('click', function (e) {
    if (e.target.closest('#retryBtn')) {
      delete quizState[current.id];
      document.getElementById('quizSlot').innerHTML = quizHtml(current.id);
      var first = main.querySelector('input[name="q0"]');
      if (first) first.focus();
      return;
    }
    if (e.target.closest('#resetBtn')) { document.getElementById('resetDlg').showModal(); return; }
    var shot = e.target.closest('.shot__open');
    if (shot) {
      var img = document.getElementById('shotImg');
      img.src = shot.getAttribute('data-src');
      img.alt = shot.getAttribute('data-cap');
      document.getElementById('shotCap').textContent = shot.getAttribute('data-cap');
      document.getElementById('shotDlg').showModal();
    }
  });

  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('[data-close]')) d.close();
    });
  });

  document.getElementById('resetYes').addEventListener('click', function () {
    progress = { lessons: {}, last: null };
    quizState = {};
    save();
    document.getElementById('resetDlg').close();
    render();
    live.textContent = t('resetDone');
    var btn = document.getElementById('resetBtn');
    if (btn) btn.focus();
  });

  /* Keep two open tabs in step. */
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { progress = loadProgress(); if (current.kind !== 'lesson') render(); }
  });

  render();
}());
