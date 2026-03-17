import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Event from "sap/ui/base/Event";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";
import Dialog from "sap/m/Dialog";
import HBox from "sap/m/HBox";
import Token from "sap/m/Token";
import Fragment from "sap/ui/core/Fragment";
import Select from "sap/m/Select";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import formatter from "../model/formatter";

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
	messageName: string;
	lineOfBusiness: string;
	createdOn: string;
	createdBy: string;
	status: string;
}

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class EngagementFlowObject extends BaseController {
	private emailPreviewDialog: Dialog;

	public onInit(): void {
		const oEditModel = new JSONModel({
			mode: "create",
			pageTitle: "",
			flowId: "",
			flowName: "",
			lineOfBusiness: "",
			messageId: "",
			status: "Inactive",
			selectedMessage: null
		});
		this.getView().setModel(oEditModel, "editModel");

		this.getRouter().getRoute("engagementFlowCreate").attachPatternMatched(this.onCreateMatched, this);
		this.getRouter().getRoute("engagementFlowCreateFromMessage").attachPatternMatched(this.onCreateFromMessageMatched, this);
		this.getRouter().getRoute("engagementFlowEdit").attachPatternMatched(this.onEditMatched, this);
	}

	private onCreateMatched(): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		oEditModel.setData({
			mode: "create",
			pageTitle: "Create Engagement Flow",
			flowId: "",
			flowName: "",
			lineOfBusiness: "",
			messageId: "",
			status: "Inactive",
			selectedMessage: null
		});
		this.filterEligibleMessages();
	}

	private onCreateFromMessageMatched(oEvent: Event): void {
		const sMessageId = (oEvent.getParameter("arguments") as { messageId: string }).messageId;
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		oEditModel.setData({
			mode: "create",
			pageTitle: "Create Engagement Flow",
			flowId: "",
			flowName: "",
			lineOfBusiness: "",
			messageId: sMessageId,
			status: "Inactive",
			selectedMessage: null
		});
		this.filterEligibleMessages();
		// After data is potentially loaded, select the message
		setTimeout(() => {
			this.selectMessageById(sMessageId);
		}, 100);
	}

	private onEditMatched(oEvent: Event): void {
		const sFlowId = (oEvent.getParameter("arguments") as { flowId: string }).flowId;
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const oFlow = aFlows.find((f) => f.flowId === sFlowId);

		if (!oFlow) {
			this.getRouter().navTo("engagementFlows");
			return;
		}

		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		oEditModel.setData({
			mode: "edit",
			pageTitle: "Edit Engagement Flow",
			flowId: oFlow.flowId,
			flowName: oFlow.flowName,
			lineOfBusiness: oFlow.lineOfBusiness,
			messageId: oFlow.messageId,
			status: oFlow.status,
			selectedMessage: null
		});
		this.filterEligibleMessages();
		this.selectMessageById(oFlow.messageId);
	}

	private filterEligibleMessages(): void {
		const oSelect = this.byId("messageSelect") as Select;
		if (!oSelect) return;
		const oBinding = oSelect.getBinding("items");
		if (oBinding) {
			oBinding.filter([
				new Filter("flowEligibility", FilterOperator.EQ, "Eligible")
			]);
		}
	}

	private selectMessageById(sMessageId: string): void {
		if (!sMessageId) return;
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aMessages = oDataModel.getProperty("/messages") as Message[];
		const oMessage = aMessages.find((m) => m.messageId === sMessageId);

		if (oMessage) {
			const oEditModel = this.getView().getModel("editModel") as JSONModel;
			oEditModel.setProperty("/messageId", sMessageId);
			oEditModel.setProperty("/selectedMessage", { ...oMessage });
			this.renderTokenTags(oMessage.personalizationTokens);
		}
	}

	public onMessageChange(oEvent: Event): void {
		const oSelect = oEvent.getSource() as Select;
		const sKey = oSelect.getSelectedKey();
		const oEditModel = this.getView().getModel("editModel") as JSONModel;

		if (!sKey) {
			oEditModel.setProperty("/messageId", "");
			oEditModel.setProperty("/selectedMessage", null);
			this.clearTokenTags();
			return;
		}

		this.selectMessageById(sKey);
	}

	private renderTokenTags(aTokens: string[]): void {
		const oContainer = this.byId("tokenContainer") as HBox;
		if (!oContainer) return;
		oContainer.removeAllItems();

		if (aTokens) {
			aTokens.forEach((sToken) => {
				const oToken = new Token({
					text: sToken,
					editable: false
				});
				oToken.addStyleClass("sapUiTinyMarginEnd");
				oContainer.addItem(oToken);
			});
		}
	}

	private clearTokenTags(): void {
		const oContainer = this.byId("tokenContainer") as HBox;
		if (oContainer) {
			oContainer.removeAllItems();
		}
	}

	public async onPreviewEmail(): Promise<void> {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sMessageId = oEditModel.getProperty("/messageId") as string;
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

	public onSave(): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sFlowName = (oEditModel.getProperty("/flowName") as string || "").trim();
		const sLoB = oEditModel.getProperty("/lineOfBusiness") as string;
		const sMessageId = oEditModel.getProperty("/messageId") as string;

		if (!sFlowName || !sLoB || !sMessageId) {
			MessageBox.warning("Please fill in all required fields: Flow Name, Line of Business, and Message.");
			return;
		}

		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const aMessages = oDataModel.getProperty("/messages") as Message[];
		const oMessage = aMessages.find((m) => m.messageId === sMessageId);
		const sMode = oEditModel.getProperty("/mode") as string;

		if (sMode === "create") {
			const sNewId = "EF" + String(aFlows.length + 1).padStart(3, "0");
			const oNewFlow: EngagementFlow = {
				flowId: sNewId,
				flowName: sFlowName,
				messageId: sMessageId,
				messageName: oMessage?.messageName || "",
				lineOfBusiness: sLoB,
				createdOn: new Date().toISOString().split("T")[0],
				createdBy: "John Doe",
				status: "Inactive"
			};
			aFlows.push(oNewFlow);
			oDataModel.setProperty("/engagementFlows", aFlows);
			MessageToast.show(`Engagement Flow "${sFlowName}" created.`);
		} else {
			const sFlowId = oEditModel.getProperty("/flowId") as string;
			const iIndex = aFlows.findIndex((f) => f.flowId === sFlowId);
			if (iIndex >= 0) {
				aFlows[iIndex].flowName = sFlowName;
				aFlows[iIndex].lineOfBusiness = sLoB;
				aFlows[iIndex].messageId = sMessageId;
				aFlows[iIndex].messageName = oMessage?.messageName || "";
				oDataModel.setProperty("/engagementFlows", aFlows);
				MessageToast.show(`Engagement Flow "${sFlowName}" updated.`);
			}
		}

		this.getRouter().navTo("engagementFlows");
	}

	public onActivate(): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sFlowName = oEditModel.getProperty("/flowName") as string;

		MessageBox.confirm(
			`Are you sure you want to activate "${sFlowName}"?`,
			{
				title: "Activate Engagement Flow",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						this.setFlowStatus("Active");
					}
				}
			}
		);
	}

	public onDeactivate(): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sFlowName = oEditModel.getProperty("/flowName") as string;

		MessageBox.confirm(
			`Are you sure you want to deactivate "${sFlowName}"?`,
			{
				title: "Deactivate Engagement Flow",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						this.setFlowStatus("Inactive");
					}
				}
			}
		);
	}

	private setFlowStatus(sNewStatus: string): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sFlowId = oEditModel.getProperty("/flowId") as string;
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const iIndex = aFlows.findIndex((f) => f.flowId === sFlowId);

		if (iIndex >= 0) {
			aFlows[iIndex].status = sNewStatus;
			oDataModel.setProperty("/engagementFlows", aFlows);
			oEditModel.setProperty("/status", sNewStatus);
			MessageToast.show(`Engagement Flow ${sNewStatus === "Active" ? "activated" : "deactivated"}.`);
		}
	}

	public onCancel(): void {
		this.getRouter().navTo("engagementFlows");
	}
}
