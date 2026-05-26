import DashboardLayout from "@/components/layout/dashboard-layout";

export default function SettingsPage() {
    return (
        <DashboardLayout>

            <div className="space-y-6">

                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                    Organization Settings
                </div>

                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                    WhatsApp API Settings
                </div>

                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                    Team & Permissions
                </div>

            </div>

        </DashboardLayout>
    );
}