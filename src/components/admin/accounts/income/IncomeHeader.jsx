import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const IncomeHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Income Management"}
      description={"Add and track school incomes"}
      elements={elements}
    />
  );
}

export default IncomeHeader
