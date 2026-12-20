import CommonHeader from '@/components/common/CommonHeader'
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const PayrollHeader = ({ elements = [] }) => {
  const navigate = useNavigate();
  return (
    <CommonHeader
      title={"Payroll Management"}
      description={"Manage teacher salary and payments"}
      elements={[
        ...elements,
        <Button
          key="add-salaries"
          className="bg-red-700 hover:bg-red-800 text-white flex-1"
          onClick={() => navigate("/school/accounts/salaries")}
        >
          <UserPlus className="w-4 h-4" />
          Add Salaries
        </Button>,
      ]}
    />
  );
}

export default PayrollHeader
