import CommonHeader from '@/components/common/CommonHeader'
import { Button } from '@/components/ui/button';
import { PlusIcon } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const FeesHeader = ({ elements = [] }) => {
  const navigate = useNavigate();
  return (
    <CommonHeader
      title={"Student Fees Management"}
      description={"View and manage student fees by class"}
      elements={[
        ...elements,
        <Button
          key="create-fee-structure"
          variant="outline"
          onClick={() => {
            navigate("/school/accounts/fees/create");
          }}
          className="hover:bg-red-800 bg-red-700 text-white hover:text-white"
        >
          <PlusIcon className="h-4 w-4" />
          Create Fee Structure
        </Button>,
      ]}
    />
  );
}

export default FeesHeader
