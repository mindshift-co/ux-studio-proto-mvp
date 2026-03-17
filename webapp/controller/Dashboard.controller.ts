import BaseController from "./BaseController";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import Table from "sap/m/Table";
import JSONModel from "sap/ui/model/json/JSONModel";
import { ListBase$ItemPressEvent } from "sap/m/ListBase";
import { Table$SelectionChangeEvent } from "sap/m/Table";
import ColumnListItem from "sap/m/ColumnListItem";
import Button from "sap/m/Button";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class Dashboard extends BaseController {
	public onInit(): void {
		this.getRouter().getRoute("dashboard").attachPatternMatched(this.onRouteMatched, this);
	}

	private onRouteMatched(): void {
		// Apply filter to only show active flows
		const oTable = this.byId("activeFlowsTable") as Table;
		oTable.removeSelections(true);
		(this.byId("btnDashDeactivate") as Button).setEnabled(false);
		const oBinding = oTable.getBinding("items");
		if (oBinding) {
			oBinding.filter([new Filter("status", FilterOperator.EQ, "Active")]);
		}
	}

	public onSelectionChange(oEvent: Table$SelectionChangeEvent): void {
		const bSelected = !!oEvent.getParameter("listItem")?.getSelected();
		(this.byId("btnDashDeactivate") as Button).setEnabled(bSelected);
	}

	public onDeactivate(): void {
		const oTable = this.byId("activeFlowsTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sName = oContext.getProperty("flowName") as string;

		MessageBox.confirm(
			`Are you sure you want to deactivate "${sName}"?`,
			{
				title: "Deactivate Engagement Flow",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						const sPath = oContext.getPath();
						oModel.setProperty(sPath + "/status", "Inactive");
						oTable.removeSelections(true);
						(this.byId("btnDashDeactivate") as Button).setEnabled(false);
						MessageToast.show(`"${sName}" deactivated.`);
					}
				}
			}
		);
	}

	public onFlowPress(oEvent: ListBase$ItemPressEvent): void {
		const oItem = oEvent.getParameter("listItem") as ColumnListItem;
		const oContext = oItem.getBindingContext("data");
		const sFlowId = oContext.getProperty("flowId") as string;
		this.getRouter().navTo("engagementFlowEdit", { flowId: sFlowId });
	}
}
