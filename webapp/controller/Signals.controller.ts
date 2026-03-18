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
export default class Signals extends BaseController {
	public onInit(): void {
		this.getRouter().getRoute("signals").attachPatternMatched(this.onRouteMatched, this);
	}

	private onRouteMatched(): void {
		const oTable = this.byId("signalsTable") as Table;
		oTable.removeSelections(true);
		this.resetButtons();
	}

	public onFilter(): void {
		const aFilters: Filter[] = [];

		const sQuery = (this.byId("sigSearchField") as SearchField).getValue();
		if (sQuery) {
			aFilters.push(new Filter("signalName", FilterOperator.Contains, sQuery));
		}

		const sLoB = (this.byId("sigLoBFilter") as Select).getSelectedKey();
		if (sLoB) {
			aFilters.push(new Filter("lineOfBusiness", FilterOperator.EQ, sLoB));
		}

		const sEligibility = (this.byId("sigEligibilityFilter") as Select).getSelectedKey();
		if (sEligibility) {
			aFilters.push(new Filter("flowEligibility", FilterOperator.EQ, sEligibility));
		}

		const sStatus = (this.byId("sigStatusFilter") as Select).getSelectedKey();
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

		const oTable = this.byId("signalsTable") as Table;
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

		(this.byId("btnSigMarkEligible") as Button).setEnabled(!bEligible);
		(this.byId("btnSigMarkNotEligible") as Button).setEnabled(bEligible);
		(this.byId("btnSigCreateEF") as Button).setEnabled(bEligible);
	}

	private resetButtons(): void {
		(this.byId("btnSigMarkEligible") as Button).setEnabled(false);
		(this.byId("btnSigMarkNotEligible") as Button).setEnabled(false);
		(this.byId("btnSigCreateEF") as Button).setEnabled(false);
	}

	public onMarkEligible(): void {
		const oTable = this.byId("signalsTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sName = oContext.getProperty("signalName") as string;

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
						(this.byId("btnSigMarkEligible") as Button).setEnabled(false);
						(this.byId("btnSigMarkNotEligible") as Button).setEnabled(true);
						(this.byId("btnSigCreateEF") as Button).setEnabled(true);
					}
				}
			}
		);
	}

	public onMarkNotEligible(): void {
		const oTable = this.byId("signalsTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sName = oContext.getProperty("signalName") as string;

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
						(this.byId("btnSigMarkEligible") as Button).setEnabled(true);
						(this.byId("btnSigMarkNotEligible") as Button).setEnabled(false);
						(this.byId("btnSigCreateEF") as Button).setEnabled(false);
					}
				}
			}
		);
	}

	public onCreateEF(): void {
		const oTable = this.byId("signalsTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sSignalId = oContext.getProperty("signalId") as string;
		this.getRouter().navTo("engagementFlowCreateFromSignal", { signalId: sSignalId });
	}
}
