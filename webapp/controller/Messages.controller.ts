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
}

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class Messages extends BaseController {
	public onInit(): void {
		this.getRouter().getRoute("messages").attachPatternMatched(this.onRouteMatched, this);
	}

	private onRouteMatched(): void {
		const oTable = this.byId("messagesTable") as Table;
		oTable.removeSelections(true);
		this.setButtonsEnabled(false);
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
		const bSelected = !!oEvent.getParameter("listItem")?.getSelected();
		this.setButtonsEnabled(bSelected);
	}

	private setButtonsEnabled(bEnabled: boolean): void {
		(this.byId("btnMarkEligible") as Button).setEnabled(bEnabled);
		(this.byId("btnCreateEF") as Button).setEnabled(bEnabled);
	}

	public onMarkEligible(): void {
		const oTable = this.byId("messagesTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sName = oContext.getProperty("messageName") as string;
		const sCurrentEligibility = oContext.getProperty("flowEligibility") as string;

		if (sCurrentEligibility === "Eligible") {
			MessageToast.show(`"${sName}" is already eligible.`);
			return;
		}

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
					}
				}
			}
		);
	}

	public onCreateEF(): void {
		const oTable = this.byId("messagesTable") as Table;
		const oItem = oTable.getSelectedItem() as ColumnListItem;
		if (!oItem) return;

		const oContext = oItem.getBindingContext("data");
		const sMessageId = oContext.getProperty("messageId") as string;
		const sEligibility = oContext.getProperty("flowEligibility") as string;

		if (sEligibility !== "Eligible") {
			MessageBox.warning("This message must be marked as eligible before it can be used in an engagement flow.");
			return;
		}

		this.getRouter().navTo("engagementFlowCreateFromMessage", { messageId: sMessageId });
	}
}
