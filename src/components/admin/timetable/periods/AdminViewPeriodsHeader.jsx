import CommonHeader from '@/components/common/CommonHeader';
import React from 'react'

const AdminViewPeriodsHeader = ({ elements }) => {
  return (
    <CommonHeader
      title={"Manage Class Periods"}
      description={"View weekly class timetables, edit slots, and manage periods"}
      elements={elements}
    />
  );
};

export default AdminViewPeriodsHeader