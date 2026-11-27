import React from 'react';
import PropTypes from 'prop-types';
import { PAGE_KEYS } from '../config/constants';

const NotFound = ({ setCurrentPage }) => {
  return (
    <article className="not-found" aria-labelledby="not-found-heading">
      <p className="page-kicker">404</p>
      <h1 id="not-found-heading">Page not found</h1>
      <p className="page-lede">
        That link does not match a page on this site. Head back to selected work or get in touch.
      </p>
      <ul className="actions">
        <li>
          <button
            type="button"
            className="button"
            onClick={() => setCurrentPage(PAGE_KEYS.PORTFOLIO)}
          >
            Back to work
          </button>
        </li>
        <li>
          <button
            type="button"
            className="button secondary"
            onClick={() => setCurrentPage(PAGE_KEYS.CONTACT)}
          >
            Contact
          </button>
        </li>
      </ul>
    </article>
  );
};

NotFound.propTypes = {
  setCurrentPage: PropTypes.func.isRequired
};

export default NotFound;
