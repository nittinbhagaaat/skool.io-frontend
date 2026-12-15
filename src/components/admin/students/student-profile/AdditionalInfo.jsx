import { Separator } from "@radix-ui/react-dropdown-menu";
import { TabsContent } from "@radix-ui/react-tabs";
import {
  Car,
  Coins,
  MapPin,
  Clock,
  User,
  Phone,
  AlertCircle,
  CheckCircle,
  XCircle,
  IndianRupee,
  Percent,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { calculateStudentFeeBreakdown } from "@/utils/feeCalculator";

const AdditionalInfo = ({ student }) => {
  // Format currency
  const formatCurrency = (amount) => {
    if (!amount || isNaN(amount)) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate fee details
  const {
    grossAmount,
    discountPercentage,
    discountAmount,
    discountName,
    netAmount: totalFees,
  } = calculateStudentFeeBreakdown(student);
  return (
    <TabsContent value="additionalInfo" className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fees Information */}
        <div className="space-y-4 bg-linear-to-br from-red-50 to-orange-50 p-6 rounded-xl border-2 border-red-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Coins className="h-5 w-5 text-red-700" />
              Fee Details
            </h3>
          </div>

          <Separator className="my-4 bg-red-200" />

          <div className="space-y-3">
            {/* Total Fees */}
            <div className="flex justify-between items-center p-3 bg-white rounded-lg">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  {discountPercentage > 0 ? "Net Monthly Fees:" : "Total Monthly Fees:"}
                </span>
              </div>
              <span className="font-bold text-lg text-gray-900">
                {formatCurrency(totalFees)}
              </span>
            </div>

            {discountPercentage > 0 && (
              <div className="flex justify-between items-center p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <Percent className="h-4 w-4 text-emerald-700" />
                  <span className="text-emerald-800 text-sm font-medium">
                    {discountName || "Discount"} ({discountPercentage}% off {formatCurrency(grossAmount)})
                  </span>
                </div>
                <span className="font-semibold text-emerald-700">
                  -{formatCurrency(discountAmount)}
                </span>
              </div>
            )}

            {student?.fees?.map((fee, idx) => (
              <div
                key={`${fee?.type || "fee"}-${idx}`}
                className="flex justify-between items-center p-3 bg-white rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-gray-600">{fee?.type}</span>
                </div>
                <span className="font-semibold text-red-700">
                  {formatCurrency(fee?.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Transport Information */}
        <div className="space-y-4 bg-linear-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Car className="h-5 w-5 text-blue-700" />
              Transport Details
            </h3>
            {student?.transport && (
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800"
              >
                <CheckCircle className="h-3 w-3 mr-1" />
                Active
              </Badge>
            )}
          </div>

          <Separator className="my-4 bg-blue-200" />

          {student?.transport ? (
            <div className="space-y-3">
              {/* Route Name */}
              <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Route Name:</span>
                </div>
                <span className="font-medium text-gray-900">
                  {student.transport.route || "N/A"}
                </span>
              </div>

              {/* Vehicle Number */}
              {student?.transport?.vehicleNumber && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Vehicle Number:</span>
                  </div>
                  <span className="font-medium text-gray-900 font-mono">
                    {student.transport.vehicleNumber}
                  </span>
                </div>
              )}

              {/* Driver Name */}
              {student?.transport?.driverName && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Driver Name:</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.driverName}
                  </span>
                </div>
              )}

              {/* Driver Contact */}
              {student?.transport?.driverPhone && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Driver Contact:</span>
                  </div>
                  <a
                    href={`tel:${student.transport.driverPhone}`}
                    className="font-medium text-blue-700 hover:underline"
                  >
                    {student.transport.driverPhone}
                  </a>
                </div>
              )}

              {/* Pickup Point */}
              {student?.transport?.pickupPoint && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Pickup Point:</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.pickupPoint}
                  </span>
                </div>
              )}

              {/* Pickup Time */}
              {student?.transport?.pickupTime && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Pickup Time:</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.pickupTime}
                  </span>
                </div>
              )}

              {/* Drop Time */}
              {student?.transport?.dropTime && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Drop Time:</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.dropTime}
                  </span>
                </div>
              )}

              {/* Transport Fees */}
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-blue-700" />
                  <span className="text-gray-600">Monthly Fees:</span>
                </div>
                <span className="font-bold text-lg text-blue-900">
                  {formatCurrency(student.transport.fees || 0)}
                </span>
              </div>

              {/* Distance */}
              {student?.transport?.distance && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">Distance:</span>
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.distance} km
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">No transport enrolled</p>
              <p className="text-sm text-gray-500">
                Student is not using school transport facility
              </p>
            </div>
          )}
        </div>
      </div>
    </TabsContent>
  );
};

export default AdditionalInfo;
