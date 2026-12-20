import CommonHeader from '@/components/common/CommonHeader';
import React from 'react'

const EnquiryHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Enquiries"}
      description={"Add and track enquiries"}
      elements={elements}
    />
  );
}

export default EnquiryHeader
