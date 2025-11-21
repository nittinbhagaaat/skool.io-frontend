import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Eye,
  Edit,
  Phone,
  Mail,
  Calendar,
  MapPin,
  MoreVertical,
  GraduationCap,
  Hash,
  UserCheck,
  UserX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DeleteModal from "./DeleteModal";
import { useState } from "react";
import { updateStudentStatus } from "@/services/student.service";
import { STUDENT_PATH } from "@/utils/constants";

const StudentCard = ({ student, refresh }) => {
  const navigate = useNavigate();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleEditNavigate = () => {
    navigate(`/school/front-desk/edit-student/${student._id}`);
  };

  const handleProfileNavigate = () => {
    navigate(`/school/students/profile/${student._id}`);
  };

  const handleToggleStatus = async (student, status) => {
    try {
      setIsUpdating(true);
      
      // Replace with your actual API call
      const isUpdated = await updateStudentStatus(student, status);
      if(isUpdated){
        refresh();
      }
    } catch (error) {
      console.error("Error toggling status:", error);
    } finally {
      setIsUpdating(false);
    }
  };
  console.log(`${STUDENT_PATH}/${student.studentImage}`);

  return (
    <div>
      <Card
        key={student._id}
        className="group hover:shadow-2xl bg-red-100/20 transition-all duration-300 p-0 overflow-hidden"
      >
        {/* Student Image & Status */}
        <div className="relative p-6 bg-red-700">
          <div className="flex flex-col items-center">
            <div className="relative mb-3">
              <img
                src={
                  student.studentImage &&
                  `${STUDENT_PATH}/${student.studentImage}`
                }
                alt={student.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-white shadow-lg"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    student.name
                  )}&background=ef4444&color=fff&size=150`;
                }}
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                <GraduationCap className="w-3 h-3 text-white" />
              </div>
              
              {/* Active/Inactive Status Badge */}
              {student.isActive !== undefined && (
                <div className="absolute -top-1 -left-1">
                  <Badge
                    variant={student.isActive ? "default" : "destructive"}
                    className={`text-[10px] px-1.5 py-0.5 ${
                      student.isActive
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-gray-500 hover:bg-gray-600"
                    }`}
                  >
                    {student.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              )}
            </div>

            <h3 className="font-bold text-lg tracking-wide text-white text-center mb-1">
              {student.name}
            </h3>
            <Badge
              variant="outline"
              className="text-xs bg-white border-red-200 text-red-700"
            >
              {student.studentClass?.className}
            </Badge>
          </div>
        </div>

        {/* Student Details */}
        <CardContent className="pace-y-3">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Hash className="h-3 w-3 text-gray-400" />
              <span className="font-medium text-gray-900 truncate">
                {student.admissionNumber}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3 text-gray-400 flex-shrink-0" />
              <span className="text-gray-900 truncate font-medium">
                {student.email}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3 w-3 text-gray-400 flex-shrink-0" />
              <span className="text-gray-900 font-medium">{student.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-gray-400 flex-shrink-0" />
              <span className="text-gray-600 truncate">
                {student.address.city}, {student.address.state}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3 text-gray-400 flex-shrink-0" />
              <span className="text-gray-600">
                DOB: {new Date(student.dob).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Guardian Info */}
          <div className="bg-gray-50 rounded-lg p-3 mt-3 border border-gray-500">
            <div className="text-xs text-gray-600 mb-1">Guardian</div>
            <div className="font-medium text-sm text-gray-900">
              {student.guardian.name}
            </div>
            <div className="text-xs text-gray-600">
              {student.guardian.relation} • {student.guardian.phone}
            </div>
          </div>
        </CardContent>

        {/* Action Buttons */}
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div className="flex gap-2 flex-1">
            <Button
              size="sm"
              variant="outline"
              onClick={handleProfileNavigate}
              className="flex-1 border-gray-200 text-gray-700 hover:border-blue-500 hover:text-blue-700 hover:bg-blue-50"
            >
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleEditNavigate}
              className="flex-1 border-gray-200 text-gray-700 hover:border-green-500 hover:text-green-700 hover:bg-green-50"
            >
              <Edit className="h-3 w-3 mr-1" />
              Edit
            </Button>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="ghost"
                className="ml-2 h-8 w-8 p-0 text-gray-500 hover:text-red-700 hover:bg-red-50 outline outline-gray-700"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={handleProfileNavigate}>
                <Eye className="h-4 w-4 mr-2" />
                View Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleEditNavigate}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Student
              </DropdownMenuItem>
              
              {/* Active/Inactive Toggle Button */}
              <DropdownMenuItem
                onClick={()=>{
                  const status = student?.status === "active" ? "inactive" : "active";
                  handleToggleStatus(student, status);
                }}
                disabled={isUpdating}
                className={
                  student.status === "active"
                    ? "text-yellow-500 focus:text-orange-700 focus:bg-yellow-100"
                    : "text-green-500 focus:text-green-700 focus:bg-green-100"
                }
              >
                {student.status === "active" ? (
                  <>
                    <UserX className="h-4 w-4 mr-2 text-yellow-500" />
                    {isUpdating ? "Updating..." : "Set to Inactive"}
                  </>
                ) : (
                  <>
                    <UserCheck className="h-4 w-4 mr-2 text-green-500" />
                    {isUpdating ? "Updating..." : "Set to Active"}
                  </>
                )}
              </DropdownMenuItem>

              <DeleteModal student={student} refresh={refresh} />
            </DropdownMenuContent>
          </DropdownMenu>
        </CardFooter>
      </Card>
    </div>
  );
};

export default StudentCard;
