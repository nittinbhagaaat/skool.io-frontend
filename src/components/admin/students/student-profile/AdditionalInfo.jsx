import { TabsContent } from "@radix-ui/react-tabs";
import {
  AlertCircle,
  Car,
  CheckCircle,
  Clock,
  Coins,
  IndianRupee,
  MapPin,
  Percent,
  Phone,
  Receipt,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { calculateStudentFeeBreakdown } from "@/utils/feeCalculator";
import { formatDisplayDate, formatInr } from "@/utils/profileFormatters";

const AdditionalInfo = ({ student }) => {
  const {
    grossAmount,
    discountPercentage,
    discountAmount,
    discountName,
    netAmount: totalFees,
  } = calculateStudentFeeBreakdown(student);

  const feesLedger = student?.profileSummary?.fees || {};
  const recentInvoices = feesLedger.recentInvoices || [];

  return (
    <TabsContent value="additionalInfo" className="p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Fee Structure & Discount Breakdown */}
        <div className="space-y-4 bg-gray-50/80 p-5 rounded-xl border border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
            <Coins className="h-4 w-4 text-[var(--color-primary)]" />
            Monthly Fee Details
          </h3>

          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-gray-500" />
                <span className="text-gray-600">
                  {discountPercentage > 0 ? "Net Monthly Fees:" : "Total Monthly Fees:"}
                </span>
              </div>
              <span className="font-bold text-lg text-gray-900">
                {formatInr(totalFees)}
              </span>
            </div>

            {discountPercentage > 0 && (
              <div className="flex justify-between items-center p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <Percent className="h-4 w-4 text-emerald-700" />
                  <span className="text-emerald-800 text-xs sm:text-sm font-medium">
                    {discountName || "Discount"} ({discountPercentage}% off{" "}
                    {formatInr(grossAmount)})
                  </span>
                </div>
                <span className="font-semibold text-emerald-700">
                  -{formatInr(discountAmount)}
                </span>
              </div>
            )}

            {student?.fees?.map((fee, idx) => (
              <div
                key={`${fee?.type || "fee"}-${idx}`}
                className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[var(--color-primary)]" />
                  <span className="text-gray-700">{fee?.type}</span>
                </div>
                <span className="font-semibold text-gray-900">
                  {formatInr(fee?.amount)}
                </span>
              </div>
            ))}
          </div>

          {feesLedger.totalRecords > 0 && (
            <div className="pt-3 border-t border-gray-200 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 flex items-center gap-1.5">
                <Receipt className="h-3.5 w-3.5" />
                Payment Ledger Summary ({feesLedger.totalRecords} records)
              </p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-lg bg-white border border-gray-200">
                  <p className="font-bold text-gray-900">
                    {formatInr(feesLedger.totalBilled)}
                  </p>
                  <p className="text-gray-500">Billed</p>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-gray-200">
                  <p className="font-bold text-emerald-700">
                    {formatInr(feesLedger.totalPaid)}
                  </p>
                  <p className="text-gray-500">Paid</p>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-gray-200">
                  <p className="font-bold text-[var(--color-primary)]">
                    {formatInr(feesLedger.pendingAmount)}
                  </p>
                  <p className="text-gray-500">Pending</p>
                </div>
              </div>

              <div className="space-y-1.5">
                {recentInvoices.map((inv) => (
                  <div
                    key={inv._id}
                    className="p-2.5 rounded-lg bg-white border border-gray-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-semibold text-gray-900">
                        {inv.month || "Monthly Fee"}
                      </span>
                      <span className="text-gray-500 ml-2">
                        Due {formatDisplayDate(inv.dueDate)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">
                        {formatInr(inv.amount)}
                      </span>
                      <Badge
                        variant="outline"
                        className={
                          inv.status === "paid" || inv.isPaid
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }
                      >
                        {inv.status || (inv.isPaid ? "paid" : "pending")}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Transport Information */}
        <div className="space-y-4 bg-gray-50/80 p-5 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
              <Car className="h-4 w-4 text-[var(--color-primary)]" />
              Transport Details
            </h3>
            {student?.transport && (
              <Badge
                variant="outline"
                className="bg-emerald-50 text-emerald-700 border-emerald-200"
              >
                <CheckCircle className="h-3 w-3 mr-1" />
                Active
              </Badge>
            )}
          </div>

          {student?.transport ? (
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  Route Name
                </div>
                <span className="font-medium text-gray-900">
                  {student.transport.route || "N/A"}
                </span>
              </div>

              {student.transport.vehicleNumber && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Car className="h-4 w-4 text-gray-400" />
                    Vehicle Number
                  </div>
                  <span className="font-medium text-gray-900 font-mono">
                    {student.transport.vehicleNumber}
                  </span>
                </div>
              )}

              {student.transport.driverName && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="h-4 w-4 text-gray-400" />
                    Driver
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.driverName}
                  </span>
                </div>
              )}

              {student.transport.driverPhone && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="h-4 w-4 text-gray-400" />
                    Driver Contact
                  </div>
                  <a
                    href={`tel:${student.transport.driverPhone}`}
                    className="font-medium text-[var(--color-primary)] hover:underline"
                  >
                    {student.transport.driverPhone}
                  </a>
                </div>
              )}

              {student.transport.pickupPoint && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    Pickup Point
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.pickupPoint}
                  </span>
                </div>
              )}

              {(student.transport.pickupTime || student.transport.dropTime) && (
                <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="h-4 w-4 text-gray-400" />
                    Timing
                  </div>
                  <span className="font-medium text-gray-900">
                    {student.transport.pickupTime || "—"} –{" "}
                    {student.transport.dropTime || "—"}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex items-center gap-2 text-gray-600">
                  <IndianRupee className="h-4 w-4 text-gray-400" />
                  Transport Fee
                </div>
                <span className="font-bold text-gray-900">
                  {formatInr(student.transport.fees || 0)}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
              <Car className="h-10 w-10 text-gray-300 mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-700">
                No transport enrolled
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Student is not opted into school transport service.
              </p>
            </div>
          )}
        </div>
      </div>
    </TabsContent>
  );
};

export default AdditionalInfo;
