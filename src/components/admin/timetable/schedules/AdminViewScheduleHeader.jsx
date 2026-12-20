import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const AdminViewScheduleHeader = ({ elements }) => {
  return (
    <CommonHeader
      title={"Manage Schedules"}
      description={"View, filter, edit, and delete school schedules"}
      elements={elements}
    />
  );
};

export default AdminViewScheduleHeader
