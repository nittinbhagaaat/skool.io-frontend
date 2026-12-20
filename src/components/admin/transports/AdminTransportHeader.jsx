import CommonHeader from '@/components/common/CommonHeader';
import React from 'react';

const AdminTransportHeader = ({
  title = "Transport Management",
  description = "Manage school transport vehicles and routes",
  elements = [],
}) => {
  return (
    <CommonHeader
      title={title}
      description={description}
      elements={elements}
    />
  );
};

export default AdminTransportHeader;
