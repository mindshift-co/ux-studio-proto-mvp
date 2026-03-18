import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Table from "sap/m/Table";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import SearchField from "sap/m/SearchField";
import Select from "sap/m/Select";
import { Table$SelectionChangeEvent } from "sap/m/Table";
import MessageBox from "sap/m/MessageBox";
import Button from "sap/m/Button";
import ColumnListItem from "sap/m/ColumnListItem";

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
export default class EngagementFlows extends BaseController {
	public onInit(): void {
		this.getRouter().getRoute("engagementFlows").attachPatternMatched(this.onRouteMatched, this);
	}

	private onRouteMatched(): void {
		// Reset selection and button states
		const oTable = this.byId("efTable") as Table;
		oTable.removeSelections(true);
		this.setButtonsEnabled(false);
	}

	public onFilter(): void {
		const aFilters: Filter[] = [];

		const sQuery = (this.byId("efSearchField") as SearchField).getValue();
		if (sQuery) {
			aFilters.push(new Filter("flowName", FilterOperator.Contains, sQuery));
		}

		const sLoB = (this.byId("efLoBFilter") as Select).getSelectedKey();
		if (sLoB) {
			aFilters.push(new Filter("lineOfBusiness", FilterOperator.EQ, sLoB));
		}

		const sStatus = (this.byId("efStatusFilter") as Select).getSelectedKey();
		if (sStatus) {
			aFilters.push(new Filter("status", FilterOperator.EQ, sStatus));
		}

		const oTable = this.byId("efTable") as Table;
		const oBinding = oTable.getBinding("items");
		oBinding.filter(aFilters.length > 0 ? new Filter({ filters: aFilters, and: true }) : []);
	}

	public onSelectionChange(oEvent: Table$SelectionChangeEvent): void {
		const oItem = oEvent.getParameter("listItem") as ColumnListItem;
		const bSelected = !!oItem?.getSelected();

		if (!bSelected) {
			this.setButtonsEnabled(false);
			return;
		}

		const oContext = oItem.getBindingContext("data");
		const sStatus = oContext.getProperty("status") as string;
		const bActive = sStatus === "Active";

		(this.byId("btnEdit") as Button).setEnabled(true);
		(this.byId("btnRemove") as Button).setEnabled(true);
		(this.byId("btnActivate") as Button).setEnabled(!bActive);
		(this.byId("btnDeactivate") as Button).setEnabled(bActive);
	}

	private setButtonsEnabled(bEnabled: boolean): void {
		(this.byId("btnEdit") as Button).setEnabled(bEnabled);
		(this.byId("btnRemove") as Button).setEnabled(bEnabled);
		(this.byId("btnActivate") as Button).setEnabled(bEnabled);
		(this.byId("btnDeactivate") as Button).setEnabled(bEnabled);
	}

	public onCreateFlow(): void {
		this.getRouter().navTo("engagementFlowCreate");
	}

	public onEditFlow(): void {
		const oTable = this.byId("efTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;
		const sFlowId = oItem.getBindingContext("data").getProperty("flowId") as string;
		this.getRouter().navTo("engagementFlowEdit", { flowId: sFlowId });
	}

	public onRemoveFlow(): void {
		const oTable = this.byId("efTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sFlowName = oContext.getProperty("flowName") as string;

		MessageBox.confirm(
			`Are you sure you want to remove "${sFlowName}"? The associated message will remain untouched.`,
			{
				title: "Remove Engagement Flow",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						const aFlows = oModel.getProperty("/engagementFlows") as EngagementFlow[];
						const sFlowId = oContext.getProperty("flowId") as string;
						const iIndex = aFlows.findIndex((f) => f.flowId === sFlowId);
						if (iIndex >= 0) {
							aFlows.splice(iIndex, 1);
							oModel.setProperty("/engagementFlows", aFlows);
						}
						oTable.removeSelections(true);
						this.setButtonsEnabled(false);
					}
				}
			}
		);
	}

	public onActivateFlow(): void {
		this.toggleFlowStatus("Active");
	}

	public onDeactivateFlow(): void {
		this.toggleFlowStatus("Inactive");
	}

	private toggleFlowStatus(sNewStatus: string): void {
		const oTable = this.byId("efTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sFlowName = oContext.getProperty("flowName") as string;
		const sCurrentStatus = oContext.getProperty("status") as string;

		if (sCurrentStatus === sNewStatus) return;

		const sAction = sNewStatus === "Active" ? "activate" : "deactivate";
		const sTitle = sNewStatus === "Active" ? "Activate Engagement Flow" : "Deactivate Engagement Flow";

		MessageBox.confirm(
			`Are you sure you want to ${sAction} "${sFlowName}"?`,
			{
				title: sTitle,
				onClose: (sActionResult: string) => {
					if (sActionResult === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						const sPath = oContext.getPath();
						oModel.setProperty(sPath + "/status", sNewStatus);
						const bActive = sNewStatus === "Active";
						(this.byId("btnActivate") as Button).setEnabled(!bActive);
						(this.byId("btnDeactivate") as Button).setEnabled(bActive);
					}
				}
			}
		);
	}
}
