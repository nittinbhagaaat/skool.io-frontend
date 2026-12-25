import { useEffect, useState, useCallback } from "react";
import moment from "moment";
import { KeyRound, RefreshCw, ScanLine, ShieldCheck, Webhook } from "lucide-react";

import CommonHeader from "@/components/common/CommonHeader";
import CopyButton from "@/components/common/CopyButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getTeacherRfidConfig,
  rotateTeacherRfidKey,
} from "@/services/attendance.service";
import { API_URL } from "@/utils/constants";

/**
 * Dedicated Settings page for hardware RFID reader webhook, API key, and recent scans.
 */
export default function AdminRfidSettings() {
  const [rfidConfig, setRfidConfig] = useState(null);
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [rotatingKey, setRotatingKey] = useState(false);

  const loadConfig = useCallback(async () => {
    setLoadingConfig(true);
    try {
      const data = await getTeacherRfidConfig();
      setRfidConfig(data || null);
    } catch {
      // Error toast handled in service
    } finally {
      setLoadingConfig(false);
    }
  }, []);

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  const handleRotateKey = async () => {
    setRotatingKey(true);
    try {
      const rotated = await rotateTeacherRfidKey();
      setRfidConfig((prev) => ({ ...(prev || {}), ...(rotated || {}) }));
    } catch {
      // Error toast handled in service
    } finally {
      setRotatingKey(false);
    }
  };

  const webhookUrl = `${API_URL}${rfidConfig?.endpointPath || "/teacher-attendance/rfid/scan"}`;

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader
          title="RFID Hardware Settings"
          description="Configure your ESP32, Raspberry Pi, or gate scanner bridge to stream faculty card scans directly to the school portal."
          elements={[
            <Button
              key="refresh-rfid"
              variant="outline"
              size="sm"
              onClick={loadConfig}
              disabled={loadingConfig}
            >
              <RefreshCw className={`h-4 w-4 ${loadingConfig ? "animate-spin" : ""}`} />
              Refresh Config
            </Button>,
          ]}
        />

        {loadingConfig ? (
          <Card className="border border-gray-200 bg-white">
            <CardContent className="p-8 text-center text-sm text-gray-500">
              Loading RFID scanner configuration...
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Connection Credentials Card */}
            <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg bg-[var(--color-primary-light)] flex items-center justify-center">
                    <Webhook className="h-4.5 w-4.5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-bold text-gray-900">
                      Reader Endpoint & Device Key
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Use these credentials in your physical RFID reader firmware or local bridge.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-5 space-y-5">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Scanner Webhook Endpoint (POST)
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      readOnly
                      value={webhookUrl}
                      className="font-mono text-xs bg-gray-50 border-gray-200"
                    />
                    <CopyButton value={webhookUrl} label="Endpoint URL" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-gray-600 uppercase">
                    Device API Key Header (x-rfid-key)
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      readOnly
                      value={rfidConfig?.rfidApiKey || ""}
                      placeholder="No API key generated yet"
                      className="font-mono text-xs bg-gray-50 border-gray-200"
                    />
                    <CopyButton
                      value={rfidConfig?.rfidApiKey}
                      label="RFID API Key"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleRotateKey}
                      disabled={rotatingKey}
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${rotatingKey ? "animate-spin" : ""}`}
                      />
                      Rotate Key
                    </Button>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    Rotating the key immediately invalidates older scanner keys.
                  </p>
                </div>

                <div className="rounded-lg border border-gray-200 bg-slate-50 p-3.5 text-xs space-y-2">
                  <p className="font-semibold text-gray-800 flex items-center gap-1.5">
                    <KeyRound className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    Sample Scanner POST Payload
                  </p>
                  <pre className="font-mono text-[11px] text-gray-700 overflow-x-auto leading-relaxed">
{`POST ${webhookUrl}
Headers: { "x-rfid-key": "${rfidConfig?.rfidApiKey || "<YOUR_RFID_KEY>"}" }

{
  "rfidCardId": "AB12CD34",
  "deviceId": "STAFF-GATE-1"
}`}
                  </pre>
                </div>
              </CardContent>
            </Card>

            {/* Recent Scans Feed Card */}
            <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-lg bg-emerald-50 flex items-center justify-center">
                      <ScanLine className="h-4.5 w-4.5 text-emerald-600" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-bold text-gray-900">
                        Recent Hardware & Kiosk Scans
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Latest verified teacher card tap events recorded on your server.
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    <ShieldCheck className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                    Live Log
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="p-5">
                {rfidConfig?.recentScans?.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 border border-gray-200 rounded-lg">
                    {rfidConfig.recentScans.map((scan) => (
                      <div
                        key={scan._id}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs hover:bg-gray-50"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 truncate">
                            {scan.teacher?.name || "Teacher"}
                          </p>
                          <p className="text-gray-500 font-mono text-[11px]">
                            UID: {scan.rfidCardId || scan.teacher?.rfidCardId || "RFID"}
                            {scan.deviceId ? ` · ${scan.deviceId}` : ""}
                          </p>
                        </div>
                        <span className="text-gray-500 shrink-0">
                          {moment(scan.updatedAt || scan.checkInTime).format(
                            "DD MMM, hh:mm A"
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center border border-dashed border-gray-200 rounded-lg">
                    <ScanLine className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm font-medium text-gray-700">No Recent Scans</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Hardware reader taps will appear here once cards are scanned.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
