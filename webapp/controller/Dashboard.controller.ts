import BaseController from "./BaseController";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import Table from "sap/m/Table";
import { ListBase$ItemPressEvent } from "sap/m/ListBase";
import ColumnListItem from "sap/m/ColumnListItem";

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
		const oBinding = oTable.getBinding("items");
		if (oBinding) {
			oBinding.filter([new Filter("status", FilterOperator.EQ, "Active")]);
		}
	}

	public onFlowPress(oEvent: ListBase$ItemPressEvent): void {
		const oItem = oEvent.getParameter("listItem") as ColumnListItem;
		const oContext = oItem.getBindingContext("data");
		const sFlowId = oContext.getProperty("flowId") as string;
		this.getRouter().navTo("engagementFlowEdit", { flowId: sFlowId });
	}
}
