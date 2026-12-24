import React, { useEffect, useRef, useState } from 'react';
import { SiteHeader } from '@/layout/SiteHeader.jsx';
import { SiteFooter } from '@/layout/SiteFooter.jsx';
import { Breadcrumb } from '@/layout/Breadcrumb.jsx';
import { Action } from '@/components/Action.jsx';
import { Media } from '@/components/Media.jsx';
import { attachPointerFeedback } from '@/lib/pointer-feedback.js';

export function App({ route, Page }) {
  useEffect(attachPointerFeedback, []);

  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(null);
  const dialog = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    document.title = route.fullTitle;
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('seen');
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal, main section[id]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [route.fullTitle]);

  useEffect(() => {
    if (modal) {
      lastFocus.current = document.activeElement;
      dialog.current.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lastFocus.current?.focus();
    }
  }, [modal]);

  function close() {
    dialog.current.close();
    setModal(null);
  }

  return (
    <>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <SiteHeader menu={menu} setMenu={setMenu} category={route.category} isHome={route.path === '/'} />
      <main id="top" className={route.path === '/' ? 'home-page' : 'subpage'}>
        <div id="main-content" tabIndex="-1">
          {route.breadcrumb && <Breadcrumb category={route.breadcrumb.category} title={route.breadcrumb.title} />}
          <Page
            route={route}
            onWeChat={() =>
              setModal({ title: 'Connect on WeChat', kicker: 'Contact / Sol Wang', body: [], wechat: true })
            }
          />
        </div>
      </main>
      <SiteFooter />
      <dialog
        className={modal?.wechat ? 'wechat-dialog' : undefined}
        aria-label={modal?.title}
        ref={dialog}
        onCancel={e => {
          e.preventDefault();
          close();
        }}
        onClick={e => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="reader">
          <button type="button" className="reader-close" onClick={close} aria-label="Close detail">
            Close ×
          </button>
          <p className="eyebrow">{modal?.kicker}</p>
          {modal?.portrait && <img className="reader-portrait" src={modal.portrait} alt={modal.title} />}
          <h2>{modal?.title}</h2>
          {modal?.wechat && (
            <div className="wechat-card">
              <img
                src="/assets/contact/sol-wechat.png"
                alt="Sol Wang’s WeChat contact QR code. Scan with WeChat to add Sol."
              />
              <Action href="/assets/contact/sol-wechat.png" download="Blux-Sol-WeChat.png">
                Save QR image <span>↓</span>
              </Action>
            </div>
          )}
          {modal?.media && <Media media={modal.media} />}
          {modal?.body?.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </dialog>
    </>
  );
}
