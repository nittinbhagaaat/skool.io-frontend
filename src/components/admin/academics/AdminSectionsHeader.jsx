import CommonHeader from '@/components/common/CommonHeader'
import { Badge } from '@/components/ui/badge';
import React from 'react'

const AdminSectionsHeader = ({ sectionsLength }) => {
  return (
    <CommonHeader
      title={"Section Management"}
      description={"Create and manage class sections"}
      elements={[
        <Badge variant={"primary"} className={"text-black"}>
          {sectionsLength} section(s)
        </Badge>,
      ]}
    />
  );
};

export default AdminSectionsHeader
