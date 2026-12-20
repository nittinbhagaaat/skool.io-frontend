import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const AdminBonafideCertificateHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Bonafide Certificates"}
      description={"Add and track student bonafide certificates"}
      elements={elements}
    />
  );
}

export default AdminBonafideCertificateHeader;
