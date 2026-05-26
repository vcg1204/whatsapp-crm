import { X } from "lucide-react";

interface LeadDetailsProps {
    lead: any;
    onClose: () => void;
}

export default function LeadDetails({
    lead,
    onClose,
}: LeadDetailsProps) {

    if (!lead) return null;

    return (
        <div className="w-[380px] border-l border-white/10 bg-[#08101d]/80 backdrop-blur-2xl p-6 overflow-auto">

            <div className="flex items-center justify-between mb-8">

                <div>
                    <h2 className="text-2xl font-semibold">
                        {lead.name}
                    </h2>

                    <p className="text-white/40 mt-1">
                        {lead.phone}
                    </p>
                </div>

                <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center hover:bg-white/[0.06]"
                >
                    <X size={18} />
                </button>

            </div>

            <div className="space-y-5">

                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-white/40 text-sm mb-2">
                        Priority
                    </div>

                    <div className="font-medium">
                        {lead.priority}
                    </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-white/40 text-sm mb-2">
                        Stage
                    </div>

                    <select
                        value={lead.stage}
                        onChange={async (e) => {

                            await fetch("/api/leads", {
                                method: "PATCH",
                                headers: {
                                    "Content-Type": "application/json",
                                },
                                body: JSON.stringify({
                                    id: lead.id,
                                    stage: e.target.value,
                                }),
                            });


                        }}
                        className="w-full h-11 px-4 rounded-2xl bg-[#0b1320] border border-white/10 outline-none"
                    >
                        <option>New</option>
                        <option>Qualified</option>
                        <option>Follow Up</option>
                        <option>Negotiation</option>
                        <option>Closed</option>
                    </select>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-white/40 text-sm mb-2">
                        Revenue
                    </div>

                    <div className="font-medium text-cyan-300">
                        ₹ {lead.expectedValue || 0}
                    </div>
                </div>

            </div>

        </div>
    );
}