import { StrictMode, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatInline, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import './page.css';
import { ARTICLES, CHECKED_ON } from './articles.ts';
import type { Article } from './articles.ts';
import { helpTools, SEARCH_HELP } from './helpTools.ts';
import { searchArticles } from './search.ts';
import { failureMessages, messages, moduleMessages, questionPatterns, webMessages } from './tr.ts';

// Without a site key the chat still answers through AI Wallet or an OpenRouter sign in. The key adds the free answers.
const client = new AiConnect({ siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY });

const SYSTEM = 'You are the assistant of an unofficial Turkish help page for AI Wallet and the TensorPass app. '
  + 'Search the help articles before you answer, and answer only from what they say. Answer in Turkish, in short '
  + 'steps, and address the visitor as "siz". When the articles do not cover the question, say so and point to '
  + 'https://tensorpass.app/docs. Never ask for a password, an API key or a code.';
const SUGGESTIONS = ['iPhone\'da nasıl kurarım?', 'Site API anahtarımı görür mü?', 'Ücretsiz kaç soru sorabilirim?'];
const TOPICS = [...new Set(ARTICLES.map(({ topic }) => topic))];

function Entry({ article }: { article: Article }) {
  return (
    <details id={article.id}>
      <summary>{article.title}</summary>
      {article.body.map((text) => <p key={text}>{text}</p>)}
    </details>
  );
}

// Without a query the articles stand under their topics. With one, the best match comes first.
function Page() {
  const [query, setQuery] = useState('');
  const found = useMemo(() => searchArticles(query, 6), [query]);
  return (
    <main>
      <header>
        <p className="tag">Resmî olmayan Türkçe rehber</p>
        <h1>AI Wallet yardım</h1>
        <p>Kurulum, hesaplar, gizlilik ve sık görülen sorunlar. Aradığınızı bulamazsanız yardım sohbetine sorun.</p>
      </header>
      <div className="columns">
        <section aria-label="Yardım makaleleri">
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Makalelerde ara, örneğin: safari çalışmıyor" aria-label="Makalelerde ara" />
          <p className="count" role="status">
            {query.trim() ? (found.length ? `${found.length} makale bulundu` : 'Sonuç yok. Sohbete sormayı deneyin.') : ''}
          </p>
          {query.trim() ? found.map((article) => <Entry key={article.id} article={article} />) : TOPICS.map((topic) => (
            <div key={topic}>
              <h2>{topic}</h2>
              {ARTICLES.filter((a) => a.topic === topic).map((article) => <Entry key={article.id} article={article} />)}
            </div>
          ))}
        </section>
        <aside aria-label="Yardım sohbeti">
          <AiChatInline title="Yardım sohbeti" system={SYSTEM} tools={helpTools} suggestions={SUGGESTIONS}
            toolLabels={{ [SEARCH_HELP]: 'Yardım makalelerinde arıyor' }} guards={{ questionPatterns }} credit />
        </aside>
      </div>
      <footer>
        Bu sayfa TensorPass tarafından hazırlanmadı. Bilgiler {CHECKED_ON} tarihli{' '}
        <a href="https://github.com/tensorpass/aiconnect">AI Connect belgelerinden</a> derlendi. Güncel bilgi için{' '}
        <a href="https://tensorpass.app/docs">tensorpass.app/docs</a> adresine bakın.
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiConnectProvider client={client} locale="en" messages={messages} moduleMessages={moduleMessages}
      webMessages={webMessages} failureMessages={failureMessages}>
      <Page />
    </AiConnectProvider>
  </StrictMode>,
);
