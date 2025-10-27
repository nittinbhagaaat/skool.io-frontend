import { Separator } from "@radix-ui/react-dropdown-menu";
import { TabsContent } from "@radix-ui/react-tabs";
import { Car, Coins, Globe, List, School } from "lucide-react";

const AdditionalInfo = ({ student }) => {
  return (
    <TabsContent value="additionalInfo" className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-4 bg-red-100 p-6 rounded-lg border border-red-500">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Coins className="h-5 w-5 text-red-700" />
            Fees
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Fees:</span>
              <span className="font-medium">{student.fees || 0}</span>
            </div>
          </div>
        </div>
        <div className="space-y-4 bg-red-100 p-6 rounded-lg border border-red-500">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Car className="h-5 w-5 text-red-700" />
            Transport
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Transport fees:</span>
              <span className="font-medium">{student?.transport?.fees || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Transport route:</span>
              <span className="font-medium">{student?.transport?.route || "No route"}</span>
            </div>
          </div>
        </div>
      </div>
    </TabsContent>
  );
};

export default AdditionalInfo;
