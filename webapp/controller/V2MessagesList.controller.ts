import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Table from "sap/m/Table";
import ColumnListItem from "sap/m/ColumnListItem";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import SearchField from "sap/m/SearchField";
import Select from "sap/m/Select";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";
import Button from "sap/m/Button";
import Dialog from "sap/m/Dialog";
import Fragment from "sap/ui/core/Fragment";
import formatter from "../model/formatter";

interface EngagementFlow {
	flowId: string;
	messageId: string;
	signalId: string;
	status: string;
}

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class V2MessagesList extends BaseController {
	private emailPreviewDialog: Dialog;

	public onRouteMatched(): void {
		const oTable = this.byId("v2MessagesTable") as Table;
		if (oTable) {
			oTable.removeSelections(true);
		}
		this.resetButtons();
	}

	public onRowPress(oEvent: { getSource: () => ColumnListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("data");
		if (!oContext) return;

		const sMessageId = oContext.getProperty("messageId") as string;
		this.getRouter().navTo("v2MessageDisplay", { messageId: sMessageId });
	}

	public onFilter(): void {
		const aFilters: Filter[] = [];

		const sQuery = (this.byId("v2MsgSearchField") as SearchField).getValue();
		if (sQuery) {
			aFilters.push(new Filter("messageName", FilterOperator.Contains, sQuery));
		}

		const sEligibility = (this.byId("v2MsgEligibilityFilter") as Select).getSelectedKey();
		if (sEligibility) {
			aFilters.push(new Filter("flowEligibility", FilterOperator.EQ, sEligibility));
		}

		// Status filter requires special handling since "In Use" is computed
		const sStatus = (this.byId("v2MsgStatusFilter") as Select).getSelectedKey();
		if (sStatus) {
			const oDataModel = this.getView().getModel("data") as JSONModel;
			const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
			aFilters.push(new Filter({
				path: "messageId",
				test: (sMessageId: string) => {
					const sComputedStatus = formatter.getMessageStatus(sMessageId, aFlows);
					return sComputedStatus === sStatus;
				}
			}));
		}

		const oTable = this.byId("v2MessagesTable") as Table;
		const oBinding = oTable.getBinding("items");
		oBinding.filter(aFilters.length > 0 ? new Filter({ filters: aFilters, and: true }) : []);
	}

	public onSelectionChange(): void {
		const oTable = this.byId("v2MessagesTable") as Table;
		const aItems = oTable.getSelectedItems();
		const bHasSelection = aItems.length > 0;

		(this.byId("v2BtnPreviewEmail") as Button).setEnabled(aItems.length === 1);
		(this.byId("v2BtnMarkEligible") as Button).setEnabled(bHasSelection);
		(this.byId("v2BtnMarkNotEligible") as Button).setEnabled(bHasSelection);
		(this.byId("v2BtnCreateEF") as Button).setEnabled(aItems.length === 1);
	}

	private resetButtons(): void {
		(this.byId("v2BtnPreviewEmail") as Button).setEnabled(false);
		(this.byId("v2BtnMarkEligible") as Button).setEnabled(false);
		(this.byId("v2BtnMarkNotEligible") as Button).setEnabled(false);
		(this.byId("v2BtnCreateEF") as Button).setEnabled(false);
	}

	public onMarkEligible(): void {
		const oTable = this.byId("v2MessagesTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length === 0) return;

		const iCount = aItems.length;
		const sMessage = iCount === 1
			? `Are you sure you want to mark "${(aItems[0].getBindingContext("data").getProperty("messageName") as string)}" as eligible for engagement flows?`
			: `Are you sure you want to mark ${iCount} messages as eligible for engagement flows?`;

		MessageBox.confirm(
			sMessage,
			{
				title: "Mark As Eligible",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						aItems.forEach((oItem) => {
							const sPath = oItem.getBindingContext("data").getPath();
							oModel.setProperty(sPath + "/flowEligibility", "Eligible");
						});
						MessageToast.show(iCount === 1 ? "Message marked as eligible." : `${iCount} messages marked as eligible.`);
						oTable.removeSelections(true);
						this.resetButtons();
					}
				}
			}
		);
	}

	public onMarkNotEligible(): void {
		const oTable = this.byId("v2MessagesTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length === 0) return;

		const iCount = aItems.length;
		const sMessage = iCount === 1
			? `Are you sure you want to mark "${(aItems[0].getBindingContext("data").getProperty("messageName") as string)}" as not eligible? It will no longer be available for new engagement flows.`
			: `Are you sure you want to mark ${iCount} messages as not eligible? They will no longer be available for new engagement flows.`;

		MessageBox.confirm(
			sMessage,
			{
				title: "Mark As Not Eligible",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						aItems.forEach((oItem) => {
							const sPath = oItem.getBindingContext("data").getPath();
							oModel.setProperty(sPath + "/flowEligibility", "Not Eligible");
						});
						MessageToast.show(iCount === 1 ? "Message marked as not eligible." : `${iCount} messages marked as not eligible.`);
						oTable.removeSelections(true);
						this.resetButtons();
					}
				}
			}
		);
	}

	public async onPreviewEmail(): Promise<void> {
		const oTable = this.byId("v2MessagesTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length !== 1) return;

		const oContext = aItems[0].getBindingContext("data");
		if (!oContext) return;

		const sMessageId = oContext.getProperty("messageId") as string;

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

	public onCreateEF(): void {
		const oTable = this.byId("v2MessagesTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length !== 1) return;

		const oContext = aItems[0].getBindingContext("data");
		if (!oContext) return;

		const sMessageId = oContext.getProperty("messageId") as string;
		this.getRouter().navTo("v2EngagementFlowCreateFromMessage", { messageId: sMessageId });
	}
}
