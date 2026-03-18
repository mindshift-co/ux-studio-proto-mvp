import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Table from "sap/m/Table";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import SearchField from "sap/m/SearchField";
import Select from "sap/m/Select";
import { Table$SelectionChangeEvent } from "sap/m/Table";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";
import Button from "sap/m/Button";
import ColumnListItem from "sap/m/ColumnListItem";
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
export default class Messages extends BaseController {
	private emailPreviewDialog: Dialog;

	public onInit(): void {
		this.getRouter().getRoute("messages").attachPatternMatched(this.onRouteMatched, this);
	}

	private onRouteMatched(): void {
		const oTable = this.byId("messagesTable") as Table;
		oTable.removeSelections(true);
		this.resetButtons();
	}

	public onFilter(): void {
		const aFilters: Filter[] = [];

		const sQuery = (this.byId("msgSearchField") as SearchField).getValue();
		if (sQuery) {
			aFilters.push(new Filter("messageName", FilterOperator.Contains, sQuery));
		}

		const sEligibility = (this.byId("msgEligibilityFilter") as Select).getSelectedKey();
		if (sEligibility) {
			aFilters.push(new Filter("flowEligibility", FilterOperator.EQ, sEligibility));
		}

		// Status filter requires special handling since "In Use" is computed
		const sStatus = (this.byId("msgStatusFilter") as Select).getSelectedKey();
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

		const oTable = this.byId("messagesTable") as Table;
		const oBinding = oTable.getBinding("items");
		oBinding.filter(aFilters.length > 0 ? new Filter({ filters: aFilters, and: true }) : []);
	}

	public onSelectionChange(oEvent: Table$SelectionChangeEvent): void {
		const oItem = oEvent.getParameter("listItem") as ColumnListItem;
		const bSelected = !!oItem?.getSelected();

		if (!bSelected) {
			this.resetButtons();
			return;
		}

		const oContext = oItem.getBindingContext("data");
		const sEligibility = oContext.getProperty("flowEligibility") as string;
		const bEligible = sEligibility === "Eligible";

		(this.byId("btnPreviewEmail") as Button).setEnabled(true);
		(this.byId("btnMarkEligible") as Button).setEnabled(!bEligible);
		(this.byId("btnMarkNotEligible") as Button).setEnabled(bEligible);
		(this.byId("btnCreateEF") as Button).setEnabled(bEligible);
	}

	private resetButtons(): void {
		(this.byId("btnPreviewEmail") as Button).setEnabled(false);
		(this.byId("btnMarkEligible") as Button).setEnabled(false);
		(this.byId("btnMarkNotEligible") as Button).setEnabled(false);
		(this.byId("btnCreateEF") as Button).setEnabled(false);
	}

	public onMarkEligible(): void {
		const oTable = this.byId("messagesTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sName = oContext.getProperty("messageName") as string;

		MessageBox.confirm(
			`Are you sure you want to mark "${sName}" as eligible for engagement flows?`,
			{
				title: "Mark As Eligible",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						const sPath = oContext.getPath();
						oModel.setProperty(sPath + "/flowEligibility", "Eligible");
						MessageToast.show(`"${sName}" marked as eligible.`);
						// Update button states for new eligibility
						(this.byId("btnMarkEligible") as Button).setEnabled(false);
						(this.byId("btnMarkNotEligible") as Button).setEnabled(true);
						(this.byId("btnCreateEF") as Button).setEnabled(true);
					}
				}
			}
		);
	}

	public onMarkNotEligible(): void {
		const oTable = this.byId("messagesTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sName = oContext.getProperty("messageName") as string;

		MessageBox.confirm(
			`Are you sure you want to mark "${sName}" as not eligible? It will no longer be available for new engagement flows.`,
			{
				title: "Mark As Not Eligible",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						const sPath = oContext.getPath();
						oModel.setProperty(sPath + "/flowEligibility", "Not Eligible");
						MessageToast.show(`"${sName}" marked as not eligible.`);
						// Update button states for new eligibility
						(this.byId("btnMarkEligible") as Button).setEnabled(true);
						(this.byId("btnMarkNotEligible") as Button).setEnabled(false);
						(this.byId("btnCreateEF") as Button).setEnabled(false);
					}
				}
			}
		);
	}

	public async onPreviewEmail(): Promise<void> {
		const oTable = this.byId("messagesTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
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
		const oTable = this.byId("messagesTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sMessageId = oContext.getProperty("messageId") as string;
		this.getRouter().navTo("engagementFlowCreateFromMessage", { messageId: sMessageId });
	}
}
