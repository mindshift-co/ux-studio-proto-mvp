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
export default class V2SignalsList extends BaseController {
	public onRouteMatched(): void {
		const oTable = this.byId("v2SignalsTable") as Table;
		if (oTable) {
			oTable.removeSelections(true);
		}
		this.resetButtons();
	}

	public onRowPress(oEvent: { getSource: () => ColumnListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("data");
		if (!oContext) return;

		const sSignalId = oContext.getProperty("signalId") as string;
		this.getRouter().navTo("v2SignalDisplay", { signalId: sSignalId });
	}

	public onFilter(): void {
		const aFilters: Filter[] = [];

		const sQuery = (this.byId("v2SigSearchField") as SearchField).getValue();
		if (sQuery) {
			aFilters.push(new Filter("signalName", FilterOperator.Contains, sQuery));
		}

		const sLoB = (this.byId("v2SigLoBFilter") as Select).getSelectedKey();
		if (sLoB) {
			aFilters.push(new Filter("lineOfBusiness", FilterOperator.EQ, sLoB));
		}

		const sEligibility = (this.byId("v2SigEligibilityFilter") as Select).getSelectedKey();
		if (sEligibility) {
			aFilters.push(new Filter("flowEligibility", FilterOperator.EQ, sEligibility));
		}

		const sStatus = (this.byId("v2SigStatusFilter") as Select).getSelectedKey();
		if (sStatus) {
			const oDataModel = this.getView().getModel("data") as JSONModel;
			const aFlows = oDataModel.getProperty("/engagementFlows") as EngagementFlow[];
			aFilters.push(new Filter({
				path: "signalId",
				test: (sSignalId: string) => {
					const sComputedStatus = formatter.getSignalStatus(sSignalId, aFlows);
					return sComputedStatus === sStatus;
				}
			}));
		}

		const oTable = this.byId("v2SignalsTable") as Table;
		const oBinding = oTable.getBinding("items");
		oBinding.filter(aFilters.length > 0 ? new Filter({ filters: aFilters, and: true }) : []);
	}

	public onSelectionChange(): void {
		const oTable = this.byId("v2SignalsTable") as Table;
		const aItems = oTable.getSelectedItems();
		const bHasSelection = aItems.length > 0;

		(this.byId("v2BtnSigMarkEligible") as Button).setEnabled(bHasSelection);
		(this.byId("v2BtnSigMarkNotEligible") as Button).setEnabled(bHasSelection);
		(this.byId("v2BtnSigCreateEF") as Button).setEnabled(aItems.length === 1);
	}

	private resetButtons(): void {
		(this.byId("v2BtnSigMarkEligible") as Button).setEnabled(false);
		(this.byId("v2BtnSigMarkNotEligible") as Button).setEnabled(false);
		(this.byId("v2BtnSigCreateEF") as Button).setEnabled(false);
	}

	public onMarkEligible(): void {
		const oTable = this.byId("v2SignalsTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length === 0) return;

		const iCount = aItems.length;
		const sMessage = iCount === 1
			? `Are you sure you want to mark "${(aItems[0].getBindingContext("data").getProperty("signalName") as string)}" as eligible for engagement flows?`
			: `Are you sure you want to mark ${iCount} signals as eligible for engagement flows?`;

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
						MessageToast.show(iCount === 1 ? "Signal marked as eligible." : `${iCount} signals marked as eligible.`);
						oTable.removeSelections(true);
						this.resetButtons();
					}
				}
			}
		);
	}

	public onMarkNotEligible(): void {
		const oTable = this.byId("v2SignalsTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length === 0) return;

		const iCount = aItems.length;
		const sMessage = iCount === 1
			? `Are you sure you want to mark "${(aItems[0].getBindingContext("data").getProperty("signalName") as string)}" as not eligible? It will no longer be available for new engagement flows.`
			: `Are you sure you want to mark ${iCount} signals as not eligible? They will no longer be available for new engagement flows.`;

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
						MessageToast.show(iCount === 1 ? "Signal marked as not eligible." : `${iCount} signals marked as not eligible.`);
						oTable.removeSelections(true);
						this.resetButtons();
					}
				}
			}
		);
	}

	public onCreateEF(): void {
		const oTable = this.byId("v2SignalsTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length !== 1) return;

		const oContext = aItems[0].getBindingContext("data");
		if (!oContext) return;

		const sSignalId = oContext.getProperty("signalId") as string;
		this.getRouter().navTo("v2EngagementFlowCreateFromSignal", { signalId: sSignalId });
	}
}
