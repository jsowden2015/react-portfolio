import React from 'react';

const PageLoading = () => {
  return (
    <div className="page-loading" role="status" aria-live="polite" aria-busy="true">
      <span className="page-loading-label">Loading</span>
      <div className="page-loading-bar" aria-hidden="true" />
    </div>
  );
};

export default PageLoading;
