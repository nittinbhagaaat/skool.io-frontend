import CommonHeader from '@/components/common/CommonHeader'
import { Badge } from '@/components/ui/badge';
import React from 'react'

const AdminSectionsHeader = ({ sectionsLength, elements = [] }) => {
  return (
    <CommonHeader
      title={"Section Management"}
      description={"Create and manage class sections"}
      elements={[
        <Badge key="sections-count" variant={"primary"} className={"text-black"}>
          {sectionsLength} section(s)
        </Badge>,
        ...elements,
      ]}
    />
  );
};

export default AdminSectionsHeader
