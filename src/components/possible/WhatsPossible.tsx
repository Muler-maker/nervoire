import { Transformation } from './Transformation';
import { ConnectedSystems } from './ConnectedSystems';
import { CustomerPortal } from '../portal/CustomerPortal';
import { BusinessIntelligence } from './BusinessIntelligence';
import './WhatsPossible.css';

/*
 * Section 2 — What's possible. One business, seen from four angles, read as four chapters:
 * the employee (01), the organisation (02), the customer (03) and management (04).
 * Each chapter opens on the same architectural rule carrying its numbered label.
 */
function Chapter({ n, label }: { n: string; label: string }) {
  return (
    <p className="tf-chapter">
      <span>{n} — {label}</span>
      <i aria-hidden="true" />
    </p>
  );
}

export function WhatsPossible() {
  return (
    <section id="whats-possible" className="wp" aria-labelledby="wp-title" tabIndex={-1}>
      <div className="wp-inner">
        <header className="wp-intro">
          <p className="wp-label"><i className="wp-dot" aria-hidden="true" />What’s possible</p>
          <h2 id="wp-title" className="wp-title"><span>One business.</span> <span>A better way to work.</span></h2>
          <p className="wp-lede">See how tailored digital products can transform the way your business works.</p>
        </header>

        {/* 01 · copy left, demo right */}
        <article className="tf tf--t1" aria-labelledby="tf1-title">
          <Chapter n="01" label="Operational efficiency" />
          <div className="tf-copy">
            <h3 id="tf1-title" className="tf-title">Growth shouldn’t make your business harder to run.</h3>
            <p className="tf-lede">Automate routine work and give your teams more capacity.</p>
          </div>
          <div className="tf-demo">
            <Transformation />
          </div>
        </article>

        {/* 02 · mirrored: the architecture leads on the left, the words sit on the right (copy still first in reading order) */}
        <article className="tf tf--t2" aria-labelledby="tf2-title">
          <Chapter n="02" label="Connected business systems" />
          <div className="tf-copy">
            <h3 id="tf2-title" className="tf-title">Your people shouldn’t be the link between your systems.</h3>
            <p className="tf-lede">Connect your existing systems so information moves freely between teams.</p>
          </div>
          <div className="tf-demo">
            <ConnectedSystems />
            <p className="t1-note">Illustrative scenario · Synthetic data</p>
          </div>
        </article>

        {/* 03 · intro above a full-width product */}
        <article className="tf tf--t3" aria-labelledby="tf3-title">
          <Chapter n="03" label="Digital customer experience" />
          <div className="tf-copy">
            <h3 id="tf3-title" className="tf-title">Make doing business with you easier.</h3>
            <p className="tf-lede">Give customers direct access to the information and services they need.</p>
          </div>
          <CustomerPortal />
        </article>

        {/* 04 · editorial intro (headline left, copy right) above a wide two-part decision view */}
        <article className="tf tf--t4" aria-labelledby="tf4-title">
          <Chapter n="04" label="Business intelligence" />
          <div className="tf-copy">
            <h3 id="tf4-title" className="tf-title">See what needs your attention before it becomes a problem.</h3>
            <p className="tf-lede">Anticipate risks, uncover opportunities and make better decisions.</p>
          </div>
          <div className="tf-demo">
            <BusinessIntelligence />
          </div>
        </article>
      </div>
    </section>
  );
}
