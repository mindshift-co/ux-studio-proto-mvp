import JSONModel from "sap/ui/model/json/JSONModel";

interface EngagementFlow {
	flowId: string;
	messageId: string;
	signalId: string;
	status: string;
}

export default {
	getMessageStatus(sMessageId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sMessageId) {
			return "Not In Use";
		}
		const bInUse = aFlows.some((f) => f.messageId === sMessageId);
		return bInUse ? "In Use" : "Not In Use";
	},

	getMessageStatusState(sMessageId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sMessageId) {
			return "None";
		}
		const bInUse = aFlows.some((f) => f.messageId === sMessageId);
		return bInUse ? "Success" : "None";
	},

	getSignalStatus(sSignalId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sSignalId) {
			return "Not In Use";
		}
		const bInUse = aFlows.some((f) => f.signalId === sSignalId);
		return bInUse ? "In Use" : "Not In Use";
	},

	getSignalStatusState(sSignalId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sSignalId) {
			return "None";
		}
		const bInUse = aFlows.some((f) => f.signalId === sSignalId);
		return bInUse ? "Success" : "None";
	},

	getMessageInUseText(sMessageId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sMessageId) {
			return "No";
		}
		return aFlows.some((f) => f.messageId === sMessageId) ? "Yes" : "No";
	},

	getMessageInUseState(sMessageId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sMessageId) {
			return "None";
		}
		return aFlows.some((f) => f.messageId === sMessageId) ? "Success" : "None";
	},

	getSignalInUseText(sSignalId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sSignalId) {
			return "No";
		}
		return aFlows.some((f) => f.signalId === sSignalId) ? "Yes" : "No";
	},

	getSignalInUseState(sSignalId: string, aFlows: EngagementFlow[]): string {
		if (!aFlows || !sSignalId) {
			return "None";
		}
		return aFlows.some((f) => f.signalId === sSignalId) ? "Success" : "None";
	},

	formatFlowStatusState(sStatus: string): string {
		switch (sStatus) {
			case "Active":
				return "Success";
			case "Inactive":
				return "None";
			default:
				return "None";
		}
	},

	formatEligibilityState(sEligibility: string): string {
		switch (sEligibility) {
			case "Eligible":
				return "Success";
			case "Not Eligible":
				return "None";
			default:
				return "None";
		}
	},

		formatInUseText(bInUse: boolean): string {
		return bInUse ? "Yes" : "No";
	},

	formatInUseState(bInUse: boolean): string {
		return bInUse ? "Success" : "None";
	},

	formatDate(sDate: string): string {
		if (!sDate) {
			return "";
		}
		const oDate = new Date(sDate);
		return oDate.toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	},

	processEmailTokens(sHtml: string): string {
		if (!sHtml) {
			return "";
		}
		return sHtml.replace(/\{\{(\w+)\}\}/g, (_match: string, tokenName: string) => {
			const sReadable = tokenName.replace(/([A-Z])/g, " $1").trim();
			return `<span style="display:inline-block;background-color:#e8f0fe;color:#0a6ed1;border:1px solid #b3d4fc;border-radius:4px;padding:1px 8px;font-size:13px;font-weight:600;font-family:\'72\',Arial,sans-serif;vertical-align:baseline">${sReadable}</span>`;
		});
	}
};
