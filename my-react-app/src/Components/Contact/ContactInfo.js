import React from 'react';
import PropTypes from 'prop-types';

const ContactInfo = ({ title, content }) => {
  return (
    <div className="contact-info-item">
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
};

ContactInfo.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired
};

export default ContactInfo;
