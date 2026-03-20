import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";
import Dialog from "sap/m/Dialog";
import Tokenizer from "sap/m/Tokenizer";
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
	messageName: string;
	signalId: string;
	signalName: string;
	lineOfBusiness: string;
	createdOn: string;
	createdBy: string;
	status: string;
	inUse: boolean;
}

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class V2EFObject extends BaseController {
	private emailPreviewDialog: Dialog;

	public onInit(): void {
		const oEditModel = new JSONModel({
			mode: "create",
			pageTitle: "",
			flowId: "",
			flowName: "",
			lineOfBusiness: "",
			messageId: "",
			signalId: "",
			status: "Inactive",
			selectedMessage: null,
			selectedSignal: null
		});
		this.getView().setModel(oEditModel, "editModel");
	}

	public initDisplay(sFlowId: string): void {
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const oFlow = aFlows.find((f) => f.flowId === sFlowId);

		if (!oFlow) {
			this.getRouter().navTo("v2EngagementFlows");
			return;
		}

		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		oEditModel.setData({
			mode: "display",
			pageTitle: oFlow.flowName,
			flowId: oFlow.flowId,
			flowName: oFlow.flowName,
			lineOfBusiness: oFlow.lineOfBusiness,
			messageId: oFlow.messageId,
			signalId: oFlow.signalId,
			status: oFlow.status,
			createdOn: oFlow.createdOn,
			createdBy: oFlow.createdBy,
			selectedMessage: null,
			selectedSignal: null
		});
		this.clearTokenTags();
		this.selectMessageById(oFlow.messageId);
		this.selectSignalById(oFlow.signalId);
	}

	public initCreate(): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		oEditModel.setData({
			mode: "create",
			pageTitle: "Create Engagement Flow",
			flowId: "",
			flowName: "",
			lineOfBusiness: "",
			messageId: "",
			signalId: "",
			status: "Inactive",
			selectedMessage: null,
			selectedSignal: null
		});
		this.clearTokenTags();
		this.filterEligibleMessages();
		this.filterEligibleSignals();
	}

	public initCreateFromMessage(sMessageId: string): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		oEditModel.setData({
			mode: "create",
			pageTitle: "Create Engagement Flow",
			flowId: "",
			flowName: "",
			lineOfBusiness: "",
			messageId: sMessageId,
			signalId: "",
			status: "Inactive",
			selectedMessage: null,
			selectedSignal: null
		});
		this.clearTokenTags();
		this.filterEligibleMessages();
		this.filterEligibleSignals();
		setTimeout(() => {
			this.selectMessageById(sMessageId);
		}, 100);
	}

	public initCreateFromSignal(sSignalId: string): void {
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aSignals = oDataModel.getProperty("/signals") as Signal[];
		const oSignal = aSignals.find((s) => s.signalId === sSignalId);
		const sLoB = oSignal?.lineOfBusiness || "";

		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		oEditModel.setData({
			mode: "create",
			pageTitle: "Create Engagement Flow",
			flowId: "",
			flowName: "",
			lineOfBusiness: sLoB,
			messageId: "",
			signalId: sSignalId,
			status: "Inactive",
			selectedMessage: null,
			selectedSignal: null
		});
		this.clearTokenTags();
		this.filterEligibleMessages();
		this.filterEligibleSignals();
		setTimeout(() => {
			this.selectSignalById(sSignalId);
		}, 100);
	}

	public initEdit(sFlowId: string): void {
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const oFlow = aFlows.find((f) => f.flowId === sFlowId);

		if (!oFlow) {
			this.getRouter().navTo("v2EngagementFlows");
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
			signalId: oFlow.signalId,
			status: oFlow.status,
			selectedMessage: null,
			selectedSignal: null
		});
		this.clearTokenTags();
		this.filterEligibleMessages();
		this.filterEligibleSignals();
		this.selectMessageById(oFlow.messageId);
		this.selectSignalById(oFlow.signalId);
	}

	public onEdit(): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sFlowId = oEditModel.getProperty("/flowId") as string;
		this.getRouter().navTo("v2EngagementFlowEdit", { flowId: sFlowId });
	}

	private filterEligibleMessages(): void {
		const oSelect = this.byId("v2MessageSelect") as Select;
		if (!oSelect) return;
		const oBinding = oSelect.getBinding("items");
		if (oBinding) {
			oBinding.filter([
				new Filter("flowEligibility", FilterOperator.EQ, "Eligible")
			]);
		}
	}

	private filterEligibleSignals(): void {
		const oSelect = this.byId("v2SignalSelect") as Select;
		if (!oSelect) return;
		const oBinding = oSelect.getBinding("items");
		if (!oBinding) return;

		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sLoB = oEditModel.getProperty("/lineOfBusiness") as string;

		const aFilters: Filter[] = [
			new Filter("flowEligibility", FilterOperator.EQ, "Eligible")
		];
		if (sLoB) {
			aFilters.push(new Filter("lineOfBusiness", FilterOperator.EQ, sLoB));
		}
		oBinding.filter(aFilters);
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

	private selectSignalById(sSignalId: string): void {
		if (!sSignalId) return;
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aSignals = oDataModel.getProperty("/signals") as Signal[];
		const oSignal = aSignals.find((s) => s.signalId === sSignalId);

		if (oSignal) {
			const oEditModel = this.getView().getModel("editModel") as JSONModel;
			oEditModel.setProperty("/signalId", sSignalId);
			oEditModel.setProperty("/selectedSignal", { ...oSignal });
		}
	}

	public onMessageChange(): void {
		const oSelect = this.byId("v2MessageSelect") as Select;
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

	public onSignalChange(): void {
		const oSelect = this.byId("v2SignalSelect") as Select;
		const sKey = oSelect.getSelectedKey();
		const oEditModel = this.getView().getModel("editModel") as JSONModel;

		if (!sKey) {
			oEditModel.setProperty("/signalId", "");
			oEditModel.setProperty("/selectedSignal", null);
			return;
		}

		this.selectSignalById(sKey);
	}

	public onLoBChange(): void {
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sLoB = oEditModel.getProperty("/lineOfBusiness") as string;

		this.filterEligibleSignals();

		const sSignalId = oEditModel.getProperty("/signalId") as string;
		if (sSignalId) {
			const oDataModel = this.getView().getModel("data") as JSONModel;
			const aSignals = oDataModel.getProperty("/signals") as Signal[];
			const oSignal = aSignals.find((s) => s.signalId === sSignalId);
			if (oSignal && sLoB && oSignal.lineOfBusiness !== sLoB) {
				oEditModel.setProperty("/signalId", "");
				oEditModel.setProperty("/selectedSignal", null);
			}
		}
	}

	private renderTokenTags(aTokens: string[]): void {
		const oTokenizer = this.byId("v2TokenContainer") as Tokenizer;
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

	private clearTokenTags(): void {
		const oTokenizer = this.byId("v2TokenContainer") as Tokenizer;
		if (oTokenizer) {
			oTokenizer.removeAllTokens();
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
		const sSignalId = oEditModel.getProperty("/signalId") as string || "";

		if (!sFlowName || !sLoB || !sMessageId || !sSignalId) {
			const aMissing: string[] = [];
			if (!sFlowName) aMissing.push("Engagement Flow Name");
			if (!sLoB) aMissing.push("Line of Business");
			if (!sMessageId) aMissing.push("Message");
			if (!sSignalId) aMissing.push("Trigger");
			MessageBox.warning("Please fill in the following required field" + (aMissing.length > 1 ? "s" : "") + ": " + aMissing.join(", ") + ".");
			return;
		}

		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
		const aMessages = oDataModel.getProperty("/messages") as Message[];
		const oMessage = aMessages.find((m) => m.messageId === sMessageId);
		const aSignals = oDataModel.getProperty("/signals") as Signal[];
		const oSignal = sSignalId ? aSignals.find((s) => s.signalId === sSignalId) : null;
		const sMode = oEditModel.getProperty("/mode") as string;

		if (sMode === "create") {
			const sNewId = "EF" + String(aFlows.length + 1).padStart(3, "0");
			const oNewFlow: EngagementFlow = {
				flowId: sNewId,
				flowName: sFlowName,
				messageId: sMessageId,
				messageName: oMessage?.messageName || "",
				signalId: sSignalId,
				signalName: oSignal?.signalName || "",
				lineOfBusiness: sLoB,
				createdOn: new Date().toISOString().split("T")[0],
				createdBy: "John Doe",
				status: "Inactive",
				inUse: false
			};
			aFlows.push(oNewFlow);
			oDataModel.setProperty("/engagementFlows", aFlows);
			MessageToast.show(`Engagement Flow "${sFlowName}" created.`);
			this.getRouter().navTo("v2EngagementFlowDisplay", { flowId: sNewId });
		} else {
			const sFlowId = oEditModel.getProperty("/flowId") as string;
			const iIndex = aFlows.findIndex((f) => f.flowId === sFlowId);
			if (iIndex >= 0) {
				aFlows[iIndex].flowName = sFlowName;
				aFlows[iIndex].lineOfBusiness = sLoB;
				aFlows[iIndex].messageId = sMessageId;
				aFlows[iIndex].messageName = oMessage?.messageName || "";
				aFlows[iIndex].signalId = sSignalId;
				aFlows[iIndex].signalName = oSignal?.signalName || "";
				oDataModel.setProperty("/engagementFlows", aFlows);
				MessageToast.show(`Engagement Flow "${sFlowName}" updated.`);
			}
			this.getRouter().navTo("v2EngagementFlowDisplay", { flowId: sFlowId });
		}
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
		const oEditModel = this.getView().getModel("editModel") as JSONModel;
		const sMode = oEditModel.getProperty("/mode") as string;
		const sFlowId = oEditModel.getProperty("/flowId") as string;

		if (sMode === "edit" && sFlowId) {
			this.getRouter().navTo("v2EngagementFlowDisplay", { flowId: sFlowId });
		} else {
			this.getRouter().navTo("v2EngagementFlows");
		}
	}

	public onCloseColumn(): void {
		this.getRouter().navTo("v2EngagementFlows");
	}
}
