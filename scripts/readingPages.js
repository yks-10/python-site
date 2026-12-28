import { allTopics, curriculum } from '../src/data/curriculum.js';
import { parseContent } from '../src/data/parseContent.js';
import { QUESTIONS } from '../src/data/questions.js';

const origin = 'https://www.py-path.com';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const inline = text => escape(text).replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

function blockHtml(block) {
  if (block.type === 'code') {
    const label = block.lang === 'output' ? 'Expected output' : escape(block.lang);
    return `<figure><figcaption>${label}</figcaption><pre>${escape(block.code)}</pre></figure>`;
  }
  if (block.type === 'list') {
    return '<ul>' + block.items.map(item => `<li>${inline(item)}</li>`).join('') + '</ul>';
  }
  const tag = block.type === 'paragraph' ? 'p' : block.type;
  return `<${tag}>${inline(block.text)}</${tag}>`;
}

function topicLink(topic) {
  return `<a href="/topic/${topic.id}">${escape(topic.title)}</a>`;
}

// Render the same lesson source for readers before React starts and without JS.
export function readingPages() {
  return {
    name: 'pypath-reading-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const shell = bundle['index.html'];
      const template = String(shell.source);
      if (/adsbygoogle|googlesyndication\.com/i.test(template)) {
        this.error('The shared shell must remain free of ad requests.');
      }
      const render = (path, title, description, body) => {
        const content = `<main class="reading-page">
          <nav><a href="/">PyPath</a> · <a href="/curriculum">Curriculum</a> · <a href="/interview">Interview practice</a></nav>
          <h1>${escape(title)}</h1>${body}</main>`;
        const html = template
          .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)} | PyPath</title>`)
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]*"/g,
            (_, prefix) => prefix + escape(description) + '"')
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)title"\s+content=")[^"]*"/g,
            (_, prefix) => prefix + escape(title) + '"')
          .replace(`href="${origin}/"`, `href="${origin}/${path}"`)
          .replace(`content="${origin}/"`, `content="${origin}/${path}"`)
          .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
        if (!html.includes('<main class="reading-page">')) this.error('Missing page root');
        if (!path) shell.source = html;
        else {
          // Clean URL hosts resolve either /name.html or /name/index.html.
          for (const suffix of ['.html', '/index.html']) {
            this.emitFile({ type: 'asset', fileName: path + suffix, source: html });
          }
        }
      };

      const directory = curriculum.map(level =>
        `<h2>${escape(level.title)}</h2><p>${escape(level.description)}</p>` +
        level.sections.map(section => `<h3>${escape(section.title)}</h3><ul>` +
          section.topics.map(t => `<li>${topicLink(t)}</li>`).join('') + '</ul>').join('')
      ).join('');
      render('curriculum', 'Python curriculum', 'Explore Python lessons, coding labs and projects across five levels.', directory);
      render('interview', 'Python interview questions', 'Practice Python with questions, answers and code examples.',
        QUESTIONS.map(q => `<h2>${escape(q.question)}</h2><p>${escape(q.answer)}</p>` +
          (q.code ? `<pre>${escape(q.code)}</pre>` : '')).join(''));

      for (const [index, topic] of allTopics.entries()) {
        if (!topic.content?.trim() || topic.content.includes('lessonContent.js') || !topic.subtopics?.length) {
          this.error('Incomplete lesson ' + topic.id);
        }
        const next = allTopics[index + 1];
        const lesson = parseContent(topic.content).map(blockHtml).join('');
        render('topic/' + topic.id, topic.title, topic.whatYoullLearn[0],
          lesson + (next ? `<p>Next lesson · ${topicLink(next)}</p>` : ''));
      }
      render('', 'Learn Python with PyPath', 'Study Python with guided examples, coding labs and projects.',
        `<p>Start with a lesson, predict the output, then change the code in the playground. Each level ends with five coding labs and a project.</p>
        <h2>Why does a sensor reading of zero become 20?</h2><pre>reading = 0\nprint(reading or 20)</pre>
        <p>Zero is false in a Boolean expression. Use <code>20 if reading is None else reading</code> to preserve zero and replace only missing readings.</p>
        <h2>Start a level</h2>` + curriculum.map(level =>
          `<p>${escape(level.title)} · ${topicLink(level.sections[0].topics[0])}</p>`).join(''));
    },
  };
}
