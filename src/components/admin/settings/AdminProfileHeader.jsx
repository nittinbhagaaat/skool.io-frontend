import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const AdminProfileHeader = ({elements}) => {
  return (
    <CommonHeader
      title={"School Profile"}
      description={"View and manage school information"}
      elements={elements}
    />
  );
}

export default AdminProfileHeader
