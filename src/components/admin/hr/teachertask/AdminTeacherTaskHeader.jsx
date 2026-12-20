import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const AdminTeacherTaskHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Teacher Tasks"}
      description={"Assign and manage tasks for teachers"}
      elements={elements}
    />
  );
}

export default AdminTeacherTaskHeader;
