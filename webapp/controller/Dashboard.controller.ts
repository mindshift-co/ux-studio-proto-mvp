import BaseController from "./BaseController";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import Table from "sap/m/Table";
import JSONModel from "sap/ui/model/json/JSONModel";
import ColumnListItem from "sap/m/ColumnListItem";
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
	inUse: boolean;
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

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class Dashboard extends BaseController {
	private formatter = formatter;

	public onInit(): void {
		const sGreeting = this._getGreeting();
		const oDashboardModel = new JSONModel({
			greeting: sGreeting,
			totalFlows: 0,
			activeFlows: 0,
			flowsInUse: 0,
			totalMessages: 0,
			messagesInUse: 0,
			eligibleMessages: 0,
			totalSignals: 0,
			triggersInUse: 0,
			eligibleSignals: 0,
			recentMessages: [] as MessageData[]
		});
		this.getView().setModel(oDashboardModel, "dashboardModel");

		this.getRouter().getRoute("dashboard").attachPatternMatched(this.onRouteMatched, this);
	}

	private _getGreeting(): string {
		const iHour = new Date().getHours();
		let sTimeGreeting: string;
		if (iHour < 12) {
			sTimeGreeting = "Good morning";
		} else if (iHour < 18) {
			sTimeGreeting = "Good afternoon";
		} else {
			sTimeGreeting = "Good evening";
		}
		return `${sTimeGreeting}, John.`;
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
		const iTotalFlows = aFlows.length;
		const iFlowsInUse = aFlows.filter((f) => f.inUse).length;

		const aFlowMessageIds = new Set(aFlows.map((f) => f.messageId));
		const iMessagesInUse = aMessages.filter((m) => aFlowMessageIds.has(m.messageId)).length;
		const iEligibleMessages = aMessages.filter((m) => m.flowEligibility === "Eligible").length;
		const iTotalMessages = aMessages.length;

		const aFlowSignalIds = new Set(aFlows.map((f) => f.signalId));
		const iTriggersInUse = aSignals.filter((s) => aFlowSignalIds.has(s.signalId)).length;
		const iEligibleSignals = aSignals.filter((s) => s.flowEligibility === "Eligible").length;
		const iTotalSignals = aSignals.length;

		// Recent messages sorted by date (most recent first)
		const aRecentMessages = [...aMessages]
			.sort((a, b) => b.createdOn.localeCompare(a.createdOn))
			.slice(0, 5);

		// Most used triggers: count how many flows use each signal, sort descending
		const mSignalFlowCount: Record<string, number> = {};
		aFlows.forEach((f) => {
			if (f.signalId) {
				mSignalFlowCount[f.signalId] = (mSignalFlowCount[f.signalId] || 0) + 1;
			}
		});
		const aMostUsedTriggers = aSignals
			.filter((s) => mSignalFlowCount[s.signalId])
			.map((s) => ({ ...s, flowCount: mSignalFlowCount[s.signalId] }))
			.sort((a, b) => b.flowCount - a.flowCount)
			.slice(0, 5);

		const oDashboardModel = this.getView().getModel("dashboardModel") as JSONModel;
		oDashboardModel.setData({
			greeting: this._getGreeting(),
			totalFlows: iTotalFlows,
			activeFlows: iActiveFlows,
			flowsInUse: iFlowsInUse,
			totalMessages: iTotalMessages,
			messagesInUse: iMessagesInUse,
			eligibleMessages: iEligibleMessages,
			totalSignals: iTotalSignals,
			triggersInUse: iTriggersInUse,
			eligibleSignals: iEligibleSignals,
			recentMessages: aRecentMessages,
			mostUsedTriggers: aMostUsedTriggers
		});
	}

	public onTilePress(oEvent: Event): void {
		const oSource = oEvent.getSource() as import("sap/m/GenericTile").default;
		const sTarget = oSource.data("navTarget") as string;
		if (sTarget) {
			this.getRouter().navTo(sTarget);
		}
	}

	public onFlowPress(oEvent: { getSource: () => ColumnListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("data");
		if (!oContext) return;

		const sFlowId = oContext.getProperty("flowId") as string;
		this.getRouter().navTo("v2EngagementFlowDisplay", { flowId: sFlowId });
	}

	public onMessagePress(oEvent: { getSource: () => ColumnListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("dashboardModel");
		if (!oContext) return;

		const sMessageId = oContext.getProperty("messageId") as string;
		this.getRouter().navTo("v2MessageDisplay", { messageId: sMessageId });
	}

	public onTriggerPress(oEvent: { getSource: () => ColumnListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("dashboardModel");
		if (!oContext) return;

		const sSignalId = oContext.getProperty("signalId") as string;
		this.getRouter().navTo("v2SignalDisplay", { signalId: sSignalId });
	}
}
