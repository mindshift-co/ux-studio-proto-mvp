import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Table from "sap/m/Table";
import ColumnListItem from "sap/m/ColumnListItem";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";
import SearchField from "sap/m/SearchField";
import Select from "sap/m/Select";
import MessageBox from "sap/m/MessageBox";
import Button from "sap/m/Button";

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

interface Message {
	messageId: string;
	messageName: string;
	flowEligibility: string;
}

interface Signal {
	signalId: string;
	signalName: string;
	flowEligibility: string;
}

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class V2EFList extends BaseController {
	public onInit(): void {
		const oListState = new JSONModel({ activeItemId: "" });
		this.getView().setModel(oListState, "listState");
	}

	public onRouteMatched(): void {
		const oTable = this.byId("v2EfTable") as Table;
		if (oTable) {
			oTable.removeSelections(true);
		}
		this.setButtonsEnabled(false);
		this.setActiveItemId("");
	}

	public setActiveItemId(sId: string): void {
		const oModel = this.getView().getModel("listState") as JSONModel;
		oModel.setProperty("/activeItemId", sId);
	}

	public resetSelection(): void {
		const oTable = this.byId("v2EfTable") as Table;
		if (oTable) {
			oTable.removeSelections(true);
		}
		this.setButtonsEnabled(false);
	}

	public onFilter(): void {
		const aFilters: Filter[] = [];

		const sQuery = (this.byId("v2EfSearchField") as SearchField).getValue();
		if (sQuery) {
			aFilters.push(new Filter("flowName", FilterOperator.Contains, sQuery));
		}

		const sStatus = (this.byId("v2EfStatusFilter") as Select).getSelectedKey();
		if (sStatus) {
			aFilters.push(new Filter("status", FilterOperator.EQ, sStatus));
		}

		const sInUse = (this.byId("v2EfInUseFilter") as Select).getSelectedKey();
		if (sInUse) {
			aFilters.push(new Filter({
				path: "inUse",
				test: (bInUse: boolean) => {
					return sInUse === "In Use" ? bInUse === true : bInUse !== true;
				}
			}));
		}

		const oTable = this.byId("v2EfTable") as Table;
		const oBinding = oTable.getBinding("items");
		oBinding.filter(aFilters.length > 0 ? new Filter({ filters: aFilters, and: true }) : []);
	}

	public onSelectionChange(): void {
		const oTable = this.byId("v2EfTable") as Table;
		const aItems = oTable.getSelectedItems();
		this.setButtonsEnabled(aItems.length > 0);
	}

	public onRowPress(oEvent: { getSource: () => ColumnListItem }): void {
		const oItem = oEvent.getSource();
		const oContext = oItem.getBindingContext("data");
		if (!oContext) return;

		const sFlowId = oContext.getProperty("flowId") as string;
		this.getRouter().navTo("v2EngagementFlowDisplay", { flowId: sFlowId });
	}

	private setButtonsEnabled(bEnabled: boolean): void {
		(this.byId("v2BtnRemove") as Button).setEnabled(bEnabled);
		(this.byId("v2BtnActivate") as Button).setEnabled(bEnabled);
		(this.byId("v2BtnDeactivate") as Button).setEnabled(bEnabled);
	}

	public onCreateFlow(): void {
		this.getRouter().navTo("v2EngagementFlowCreate");
	}

	public onRemoveFlow(): void {
		const oTable = this.byId("v2EfTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length === 0) return;

		const iCount = aItems.length;
		const sMessage = iCount === 1
			? `Are you sure you want to remove "${(aItems[0].getBindingContext("data").getProperty("flowName") as string)}"? The associated message will remain untouched.`
			: `Are you sure you want to remove ${iCount} engagement flows? The associated messages will remain untouched.`;

		MessageBox.confirm(
			sMessage,
			{
				title: "Remove Engagement Flow",
				onClose: (sAction: string) => {
					if (sAction === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						const aFlows = oModel.getProperty("/engagementFlows") as EngagementFlow[];
						const aFlowIds = aItems.map((oItem) =>
							oItem.getBindingContext("data").getProperty("flowId") as string
						);
						const aRemaining = aFlows.filter((f) => !aFlowIds.includes(f.flowId));
						oModel.setProperty("/engagementFlows", aRemaining);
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
		const oTable = this.byId("v2EfTable") as Table;
		const aItems = oTable.getSelectedItems();
		if (aItems.length === 0) return;

		if (sNewStatus === "Active") {
			const oModel = this.getView().getModel("data") as JSONModel;
			const aMessages = oModel.getProperty("/messages") as Message[];
			const aSignals = oModel.getProperty("/signals") as Signal[];
			const aBlocked: string[] = [];

			aItems.forEach((oItem) => {
				const oCtx = oItem.getBindingContext("data");
				const sFlowName = oCtx.getProperty("flowName") as string;
				const sMessageId = oCtx.getProperty("messageId") as string;
				const sSignalId = oCtx.getProperty("signalId") as string;
				const oMsg = aMessages.find((m) => m.messageId === sMessageId);
				const oSig = aSignals.find((s) => s.signalId === sSignalId);
				const bMsgOk = !sMessageId || (oMsg && oMsg.flowEligibility === "Eligible");
				const bSigOk = !sSignalId || (oSig && oSig.flowEligibility === "Eligible");

				if (!bMsgOk || !bSigOk) {
					const aReasons: string[] = [];
					if (!bMsgOk) aReasons.push(`message "${oMsg?.messageName}"`);
					if (!bSigOk) aReasons.push(`trigger "${oSig?.signalName}"`);
					aBlocked.push(`"${sFlowName}" (${aReasons.join(", ")} not eligible)`);
				}
			});

			if (aBlocked.length > 0) {
				MessageBox.error(
					`Cannot activate. The following flows have ineligible components:\n\n${aBlocked.join("\n")}\n\nMark the affected items as eligible before activating.`,
					{ title: "Cannot Activate" }
				);
				return;
			}
		}

		const sAction = sNewStatus === "Active" ? "activate" : "deactivate";
		const sTitle = sNewStatus === "Active" ? "Activate Engagement Flow" : "Deactivate Engagement Flow";
		const iCount = aItems.length;
		const sMessage = iCount === 1
			? `Are you sure you want to ${sAction} "${(aItems[0].getBindingContext("data").getProperty("flowName") as string)}"?`
			: `Are you sure you want to ${sAction} ${iCount} engagement flows?`;

		MessageBox.confirm(
			sMessage,
			{
				title: sTitle,
				onClose: (sActionResult: string) => {
					if (sActionResult === MessageBox.Action.OK) {
						const oModel = this.getView().getModel("data") as JSONModel;
						aItems.forEach((oItem) => {
							const sPath = oItem.getBindingContext("data").getPath();
							oModel.setProperty(sPath + "/status", sNewStatus);
						});
						oTable.removeSelections(true);
						this.setButtonsEnabled(false);
					}
				}
			}
		);
	}
}
