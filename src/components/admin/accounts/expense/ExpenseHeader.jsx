import CommonHeader from '@/components/common/CommonHeader'
import React from 'react'

const ExpenseHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Expense Management"}
      description={"Add and track expenses"}
      elements={elements}
    />
  );
}

export default ExpenseHeader
