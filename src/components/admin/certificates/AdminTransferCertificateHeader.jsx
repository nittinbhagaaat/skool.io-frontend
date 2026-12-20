import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const AdminTransferCertificateHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Transfer Certificates"}
      description={"Add and track student transfer certificates"}
      elements={elements}
    />
  );
}

export default AdminTransferCertificateHeader
