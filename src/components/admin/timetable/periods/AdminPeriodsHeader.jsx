import CommonHeader from '@/components/common/CommonHeader';
import React from 'react'

const AdminPeriodsHeader = ({ elements }) => {
  return (
    <CommonHeader
      title={"Class Periods"}
      description={"Add class periods"}
      elements={elements}
    />
  );
};

export default AdminPeriodsHeader
