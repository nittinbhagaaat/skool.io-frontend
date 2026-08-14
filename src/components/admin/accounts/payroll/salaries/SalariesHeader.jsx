import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const SalariesHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Salary Management"}
      description={"Create and manage teacher salaries"}
      elements={elements}
    />
  );
};

export default SalariesHeader
