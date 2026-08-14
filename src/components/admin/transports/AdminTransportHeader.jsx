import CommonHeader from '@/components/common/CommonHeader';
import React from 'react';

const AdminTransportHeader = ({
  title = "Transport Management",
  description = "Manage school transport vehicles and routes",
}) => {
  return (
    <CommonHeader
      title={title}
      description={description}
    />
  );
};

export default AdminTransportHeader;
