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
import Event from "sap/ui/base/Event";
import formatter from "../model/formatter";
import type Component from "../Component";

interface FlowData {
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
}

interface MessageData {
	messageId: string;
	messageName: string;
	language: string;
	createdOn: string;
	createdBy: string;
	flowEligibility: string;
}

interface SignalData {
	signalId: string;
	signalName: string;
	signalType: string;
	lineOfBusiness: string;
	description: string;
	flowEligibility: string;
	createdBy: string;
	createdOn: string;
}

interface ActivityItem {
	icon: string;
	sender: string;
	text: string;
	timestamp: string;
	sortDate: string;
}

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class Dashboard extends BaseController {
	private formatter = formatter;

	public onInit(): void {
		const oDashboardModel = new JSONModel({
			activeFlows: 0,
			inactiveFlows: 0,
			totalFlows: 0,
			messagesInUse: 0,
			eligibleMessages: 0,
			totalMessages: 0,
			eligibleSignals: 0,
			totalSignals: 0,
			recentActivity: [] as ActivityItem[]
		});
		this.getView().setModel(oDashboardModel, "dashboardModel");

		this.getRouter().getRoute("dashboard").attachPatternMatched(this.onRouteMatched, this);
	}

	private onRouteMatched(): void {
		const oComponent = this.getOwnerComponent() as Component;
		void oComponent.dataLoaded.then(() => {
			this._computeDashboardData();
			this._applyActiveFlowsFilter();
		});
	}

	private _applyActiveFlowsFilter(): void {
		const oTable = this.byId("activeFlowsTable") as Table;
		oTable.removeSelections(true);
		(this.byId("btnDashDeactivate") as Button).setEnabled(false);
		const oBinding = oTable.getBinding("items");
		if (oBinding) {
			oBinding.filter([new Filter("status", FilterOperator.EQ, "Active")]);
		}
	}

	private _computeDashboardData(): void {
		const oDataModel = this.getView().getModel("data") as JSONModel;
		const aFlows = (oDataModel.getProperty("/engagementFlows") || []) as FlowData[];
		const aMessages = (oDataModel.getProperty("/messages") || []) as MessageData[];
		const aSignals = (oDataModel.getProperty("/signals") || []) as SignalData[];

		const iActiveFlows = aFlows.filter((f) => f.status === "Active").length;
		const iInactiveFlows = aFlows.filter((f) => f.status === "Inactive").length;
		const iTotalFlows = aFlows.length;

		const aFlowMessageIds = new Set(aFlows.map((f) => f.messageId));
		const iMessagesInUse = aMessages.filter((m) => aFlowMessageIds.has(m.messageId)).length;
		const iEligibleMessages = aMessages.filter((m) => m.flowEligibility === "Eligible").length;
		const iTotalMessages = aMessages.length;

		const iEligibleSignals = aSignals.filter((s) => s.flowEligibility === "Eligible").length;
		const iTotalSignals = aSignals.length;

		// Build recent activity list
		const aFlowActivities: ActivityItem[] = aFlows.map((f) => ({
			icon: "sap-icon://process",
			sender: f.createdBy,
			text: `Created engagement flow "${f.flowName}" (${f.lineOfBusiness})`,
			timestamp: this.formatter.formatDate(f.createdOn),
			sortDate: f.createdOn
		}));

		const aMessageActivities: ActivityItem[] = aMessages.map((m) => ({
			icon: "sap-icon://email",
			sender: m.createdBy,
			text: `Created message "${m.messageName}" (${m.language})`,
			timestamp: this.formatter.formatDate(m.createdOn),
			sortDate: m.createdOn
		}));

		const aSignalActivities: ActivityItem[] = aSignals.map((s) => ({
			icon: "sap-icon://alert",
			sender: s.createdBy,
			text: `Created signal "${s.signalName}" (${s.lineOfBusiness})`,
			timestamp: this.formatter.formatDate(s.createdOn),
			sortDate: s.createdOn
		}));

		const aRecentActivity = aFlowActivities
			.concat(aMessageActivities)
			.concat(aSignalActivities)
			.sort((a, b) => b.sortDate.localeCompare(a.sortDate))
			.slice(0, 5);

		const oDashboardModel = this.getView().getModel("dashboardModel") as JSONModel;
		oDashboardModel.setData({
			activeFlows: iActiveFlows,
			inactiveFlows: iInactiveFlows,
			totalFlows: iTotalFlows,
			messagesInUse: iMessagesInUse,
			eligibleMessages: iEligibleMessages,
			totalMessages: iTotalMessages,
			eligibleSignals: iEligibleSignals,
			totalSignals: iTotalSignals,
			recentActivity: aRecentActivity
		});
	}

	public onTilePress(oEvent: Event): void {
		const oSource = oEvent.getSource() as import("sap/m/GenericTile").default;
		const sTarget = oSource.data("navTarget") as string;
		if (sTarget) {
			this.getRouter().navTo(sTarget);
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
						this._computeDashboardData();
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
