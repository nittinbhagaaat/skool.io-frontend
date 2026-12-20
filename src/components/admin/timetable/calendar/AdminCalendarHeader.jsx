import CommonHeader from '@/components/common/CommonHeader';
import React from 'react'

const AdminCalendarHeader = ({ elements }) => {
  return (
    <CommonHeader
      title={"School Calendar"}
      description={"View schedules, holidays, exams, and class timetables"}
      elements={elements}
    />
  );
};

export default AdminCalendarHeader
