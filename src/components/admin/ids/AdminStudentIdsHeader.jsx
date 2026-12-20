import CommonHeader from '@/components/common/CommonHeader';
import { Button } from '@/components/ui/button';
import { Palette } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminStudentIdsHeader = ({ elements = [] }) => {
  const navigate = useNavigate();
  return (
    <CommonHeader
      title={"Student ID Cards"}
      description={"Generate, preview, print, and download student IDs"}
      elements={[
        <Button
          key="customize-designer"
          variant="outline"
          size="sm"
          onClick={() => navigate("/school/id-cards/designer")}
        >
          <Palette className="h-4 w-4" />
          Customize Design
        </Button>,
        ...elements,
      ]}
    />
  );
}

export default AdminStudentIdsHeader;
