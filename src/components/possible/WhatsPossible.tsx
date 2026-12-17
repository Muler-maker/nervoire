import { Transformation } from './Transformation';
import { ConnectedSystems } from './ConnectedSystems';
import { CustomerPortal } from '../portal/CustomerPortal';
import './WhatsPossible.css';

/* Section 2 — What's possible. One business, seen from four angles; the first three are built. */
export function WhatsPossible() {
  return (
    <section id="whats-possible" className="wp" aria-labelledby="wp-title" tabIndex={-1}>
      <div className="wp-inner">
        <header className="wp-intro">
          <p className="wp-label"><i className="wp-dot" aria-hidden="true" />What’s possible</p>
          <h2 id="wp-title" className="wp-title"><span>One business.</span> <span>A better way to work.</span></h2>
          <p className="wp-lede">Discover how tailored digital products can improve the way your business operates, connects, serves its customers and makes decisions.</p>
        </header>

        <article className="tf" aria-labelledby="tf1-title">
          <div className="tf-copy">
            <p className="wp-label wp-label--quiet">01 — Operational efficiency</p>
            <h3 id="tf1-title" className="tf-title">Growth shouldn’t make your business harder to run.</h3>
            <p className="tf-lede">Reduce repetitive work, simplify coordination and give your teams the capacity to handle more without adding unnecessary complexity.</p>
          </div>
          <div className="tf-demo">
            <Transformation />
          </div>
        </article>

        <article className="tf tf--t2" aria-labelledby="tf2-title">
          <div className="tf-copy">
            <p className="wp-label wp-label--quiet">02 — Connected business systems</p>
            <h3 id="tf2-title" className="tf-title">Your people shouldn’t be the link between your systems.</h3>
            <p className="tf-lede">Connect existing systems and information so your teams can work together without constantly searching, transferring or reconciling data.</p>
          </div>
          <div className="tf-demo">
            <ConnectedSystems />
            <p className="t2-cap">Existing systems. New capabilities.</p>
            <p className="t1-note">Illustrative scenario · Synthetic data</p>
          </div>
        </article>

        <article className="tf tf--t3" aria-labelledby="tf3-title">
          <div className="tf-copy">
            <p className="wp-label wp-label--quiet">03 — Digital customer experience</p>
            <h3 id="tf3-title" className="tf-title">Make doing business with you easier.</h3>
            <p className="tf-lede">Give your customers direct access to the information and services they need, making every interaction simpler and more transparent.</p>
          </div>
          <CustomerPortal />
        </article>
      </div>
    </section>
  );
}
