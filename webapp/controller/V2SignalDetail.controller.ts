import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";
import StandardListItem from "sap/m/StandardListItem";

interface Signal {
	signalId: string;
	signalName: string;
	signalType: string;
	eventName: string;
	lineOfBusiness: string;
	description: string;
	flowEligibility: string;
	createdBy: string;
	createdOn: string;
}

interface EngagementFlow {
	flowId: string;
	flowName: string;
	messageId: string;
	signalId: string;
	lineOfBusiness: string;
	status: string;
}

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class V2SignalDetail extends BaseController {
	public onInit(): void {
		const oDetailModel = new JSONModel({});
		this.getView().setModel(oDetailModel, "detailModel");
	}

	public initDisplay(sSignalId: string): void {
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aSignals = oDataModel.getProperty("/signals") as Signal[];
		const oSignal = aSignals.find((s) => s.signalId === sSignalId);

		if (!oSignal) {
			this.getRouter().navTo("v2Signals");
			return;
		}

		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const aRelatedFlows = aFlows.filter((f) => f.signalId === sSignalId);
		oDetailModel.setData({ ...oSignal, relatedFlows: aRelatedFlows });
	}

	public onMarkEligible(): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sName = oDetailModel.getProperty("/signalName") as string;

		MessageBox.confirm(
			`Are you sure you want to mark "${sName}" as eligible for engagement flows?`,
			{
				title: "Mark As Eligible",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						this.setEligibility("Eligible");
						MessageToast.show("Trigger marked as eligible.");
					}
				}
			}
		);
	}

	public onMarkNotEligible(): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sName = oDetailModel.getProperty("/signalName") as string;
		const aRelatedFlows = (oDetailModel.getProperty("/relatedFlows") || []) as EngagementFlow[];

		if (aRelatedFlows.length > 0) {
			const sFlowNames = aRelatedFlows.map((f) => f.flowName).join(", ");
			const sMessage = `"${sName}" is used by ${aRelatedFlows.length} engagement flow(s): ${sFlowNames}.\n\nMarking it as not eligible will set these flows to Error status. Do you want to proceed?`;

			MessageBox.warning(
				sMessage,
				{
					title: "Affected Engagement Flows",
					actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
					emphasizedAction: MessageBox.Action.CANCEL,
					onClose: (sAction: string) => {
						if (sAction === MessageBox.Action.OK) {
							this.setEligibility("Not Eligible");
							MessageToast.show("Trigger marked as not eligible.");
						}
					}
				}
			);
		} else {
			MessageBox.confirm(
				`Are you sure you want to mark "${sName}" as not eligible? It will no longer be available for new engagement flows.`,
				{
					title: "Mark As Not Eligible",
					onClose: (sAction: string) => {
						if (sAction === MessageBox.Action.OK) {
							this.setEligibility("Not Eligible");
							MessageToast.show("Trigger marked as not eligible.");
						}
					}
				}
			);
		}
	}

	private setEligibility(sEligibility: string): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sSignalId = oDetailModel.getProperty("/signalId") as string;

		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aSignals = oDataModel.getProperty("/signals") as Signal[];
		const iIndex = aSignals.findIndex((s) => s.signalId === sSignalId);

		if (iIndex >= 0) {
			oDataModel.setProperty("/signals/" + iIndex + "/flowEligibility", sEligibility);
			oDetailModel.setProperty("/flowEligibility", sEligibility);
		}

		if (sEligibility === "Not Eligible") {
			const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
			aFlows.forEach((f, idx) => {
				if (f.signalId === sSignalId) {
					oDataModel.setProperty("/engagementFlows/" + idx + "/status", "Error");
				}
			});
			const aRelatedFlows = aFlows.filter((f) => f.signalId === sSignalId);
			oDetailModel.setProperty("/relatedFlows", aRelatedFlows);
		}
	}

	public onCreateEF(): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sSignalId = oDetailModel.getProperty("/signalId") as string;
		const sEligibility = oDetailModel.getProperty("/flowEligibility") as string;
		const sName = oDetailModel.getProperty("/signalName") as string;

		if (sEligibility !== "Eligible") {
			MessageBox.confirm(
				`"${sName}" is not eligible for engagement flows. Would you like to mark it as eligible and continue?`,
				{
					title: "Mark As Eligible?",
					onClose: (sAction: string) => {
						if (sAction === MessageBox.Action.OK) {
							this.setEligibility("Eligible");
							MessageToast.show("Trigger marked as eligible.");
							this.getRouter().navTo("v2EngagementFlowCreateFromSignal", { signalId: sSignalId });
						}
					}
				}
			);
			return;
		}

		this.getRouter().navTo("v2EngagementFlowCreateFromSignal", { signalId: sSignalId });
	}

	public onFlowPress(oEvent: { getSource: () => StandardListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("detailModel");
		if (!oContext) return;

		const sFlowId = oContext.getProperty("flowId") as string;
		this.getRouter().navTo("v2EngagementFlowDisplay", { flowId: sFlowId });
	}

	public onCloseColumn(): void {
		this.getRouter().navTo("v2Signals");
	}
}
