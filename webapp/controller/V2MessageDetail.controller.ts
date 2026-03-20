import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";
import Dialog from "sap/m/Dialog";
import Tokenizer from "sap/m/Tokenizer";
import Token from "sap/m/Token";
import Fragment from "sap/ui/core/Fragment";
import formatter from "../model/formatter";
import StandardListItem from "sap/m/StandardListItem";

interface Message {
	messageId: string;
	messageName: string;
	language: string;
	subjectLine: string;
	fromName: string;
	fromEmail: string;
	preheader: string;
	createdBy: string;
	createdOn: string;
	flowEligibility: string;
	personalizationTokens: string[];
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
export default class V2MessageDetail extends BaseController {
	private emailPreviewDialog: Dialog;

	public onInit(): void {
		const oDetailModel = new JSONModel({});
		this.getView().setModel(oDetailModel, "detailModel");
	}

	public initDisplay(sMessageId: string): void {
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aMessages = oDataModel.getProperty("/messages") as Message[];
		const oMessage = aMessages.find((m) => m.messageId === sMessageId);

		if (!oMessage) {
			this.getRouter().navTo("v2Messages");
			return;
		}

		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const aRelatedFlows = aFlows.filter((f) => f.messageId === sMessageId);
		oDetailModel.setData({ ...oMessage, relatedFlows: aRelatedFlows });
		this.renderTokenTags(oMessage.personalizationTokens);
	}

	private renderTokenTags(aTokens: string[]): void {
		const oTokenizer = this.byId("v2MsgDetailTokenizer") as Tokenizer;
		if (!oTokenizer) return;
		oTokenizer.removeAllTokens();

		if (aTokens) {
			aTokens.forEach((sToken) => {
				oTokenizer.addToken(new Token({
					text: sToken,
					editable: false
				}));
			});
		}
	}

	public onMarkEligible(): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sName = oDetailModel.getProperty("/messageName") as string;

		MessageBox.confirm(
			`Are you sure you want to mark "${sName}" as eligible for engagement flows?`,
			{
				title: "Mark As Eligible",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						this.setEligibility("Eligible");
						MessageToast.show("Message marked as eligible.");
					}
				}
			}
		);
	}

	public onMarkNotEligible(): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sName = oDetailModel.getProperty("/messageName") as string;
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
							MessageToast.show("Message marked as not eligible.");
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
							MessageToast.show("Message marked as not eligible.");
						}
					}
				}
			);
		}
	}

	private setEligibility(sEligibility: string): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sMessageId = oDetailModel.getProperty("/messageId") as string;

		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aMessages = oDataModel.getProperty("/messages") as Message[];
		const iIndex = aMessages.findIndex((m) => m.messageId === sMessageId);

		if (iIndex >= 0) {
			oDataModel.setProperty("/messages/" + iIndex + "/flowEligibility", sEligibility);
			oDetailModel.setProperty("/flowEligibility", sEligibility);
		}

		if (sEligibility === "Not Eligible") {
			const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
			aFlows.forEach((f, idx) => {
				if (f.messageId === sMessageId) {
					oDataModel.setProperty("/engagementFlows/" + idx + "/status", "Error");
				}
			});
			const aRelatedFlows = aFlows.filter((f) => f.messageId === sMessageId);
			oDetailModel.setProperty("/relatedFlows", aRelatedFlows);
		}
	}

	public onCreateEF(): void {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sMessageId = oDetailModel.getProperty("/messageId") as string;
		const sEligibility = oDetailModel.getProperty("/flowEligibility") as string;
		const sName = oDetailModel.getProperty("/messageName") as string;

		if (sEligibility !== "Eligible") {
			MessageBox.confirm(
				`"${sName}" is not eligible for engagement flows. Would you like to mark it as eligible and continue?`,
				{
					title: "Mark As Eligible?",
					onClose: (sAction: string) => {
						if (sAction === MessageBox.Action.OK) {
							this.setEligibility("Eligible");
							MessageToast.show("Message marked as eligible.");
							this.getRouter().navTo("v2EngagementFlowCreateFromMessage", { messageId: sMessageId });
						}
					}
				}
			);
			return;
		}

		this.getRouter().navTo("v2EngagementFlowCreateFromMessage", { messageId: sMessageId });
	}

	public async onPreviewEmail(): Promise<void> {
		const oDetailModel = this.getView().getModel("detailModel") as JSONModel;
		const sMessageId = oDetailModel.getProperty("/messageId") as string;
		if (!sMessageId) return;

		const oDataModel = this.getView().getModel("data") as JSONModel;
		const oTemplates = oDataModel.getProperty("/emailTemplates") as Record<string, string>;
		const sHtml = oTemplates?.[sMessageId];

		if (!sHtml) {
			MessageToast.show("No email template available for this message.");
			return;
		}

		const sProcessedHtml = formatter.processEmailTokens(sHtml);

		if (!this.emailPreviewDialog) {
			this.emailPreviewDialog = await Fragment.load({
				id: this.getView().getId(),
				name: "com.sap.orchestrationstudio.fragment.EmailPreviewDialog",
				controller: this
			}) as Dialog;
			this.getView().addDependent(this.emailPreviewDialog);
		}

		const oPreviewModel = new JSONModel({ emailContent: sProcessedHtml });
		this.emailPreviewDialog.setModel(oPreviewModel, "preview");
		this.emailPreviewDialog.open();
	}

	public onClosePreview(): void {
		if (this.emailPreviewDialog) {
			this.emailPreviewDialog.close();
		}
	}

	public onFlowPress(oEvent: { getSource: () => StandardListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("detailModel");
		if (!oContext) return;

		const sFlowId = oContext.getProperty("flowId") as string;
		this.getRouter().navTo("v2EngagementFlowDisplay", { flowId: sFlowId });
	}

	public onCloseColumn(): void {
		this.getRouter().navTo("v2Messages");
	}
}
