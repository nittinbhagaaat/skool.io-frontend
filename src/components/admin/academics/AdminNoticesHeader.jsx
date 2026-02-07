import CommonHeader from '@/components/common/CommonHeader';
import React from 'react'

const AdminNoticesHeader = ({ elements }) => {
  return (
    <CommonHeader
      title={"Notice Board"}
      description={" Manage and broadcast notices"}
      elements={[
        elements
      ]}
    />
  );
};

export default AdminNoticesHeader
