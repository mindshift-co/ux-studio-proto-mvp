import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Event from "sap/ui/base/Event";
import View from "sap/ui/core/mvc/View";
import V2EFList from "./V2EFList.controller";
import V2EFObject from "./V2EFObject.controller";

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class V2EngagementFlows extends BaseController {
	public onInit(): void {
		const oLayoutModel = new JSONModel({ layout: "OneColumn" });
		this.getView().setModel(oLayoutModel, "v2LayoutModel");

		const oRouter = this.getRouter();
		oRouter.getRoute("v2EngagementFlows").attachPatternMatched(this.onListMatched, this);
		oRouter.getRoute("v2EngagementFlowDisplay").attachPatternMatched(this.onDisplayMatched, this);
		oRouter.getRoute("v2EngagementFlowCreate").attachPatternMatched(this.onCreateMatched, this);
		oRouter.getRoute("v2EngagementFlowCreateFromMessage").attachPatternMatched(this.onCreateFromMessageMatched, this);
		oRouter.getRoute("v2EngagementFlowCreateFromSignal").attachPatternMatched(this.onCreateFromSignalMatched, this);
		oRouter.getRoute("v2EngagementFlowEdit").attachPatternMatched(this.onEditMatched, this);
	}

	private getListController(): V2EFList {
		const oListView = this.byId("v2EfListView") as View;
		return oListView.getController() as unknown as V2EFList;
	}

	private getObjectController(): V2EFObject {
		const oObjectView = this.byId("v2EfObjectView") as View;
		return oObjectView.getController() as unknown as V2EFObject;
	}

	private setLayout(sLayout: string): void {
		const oLayoutModel = this.getView().getModel("v2LayoutModel") as JSONModel;
		oLayoutModel.setProperty("/layout", sLayout);
	}

	private onListMatched(): void {
		this.setLayout("OneColumn");
		this.getListController().onRouteMatched();
	}

	private onDisplayMatched(oEvent: Event): void {
		const sFlowId = (oEvent.getParameter("arguments") as { flowId: string }).flowId;
		this.setLayout("TwoColumnsMidExpanded");
		this.getListController().setActiveItemId(sFlowId);
		this.getObjectController().initDisplay(sFlowId);
	}

	private onCreateMatched(): void {
		this.setLayout("TwoColumnsMidExpanded");
		this.getObjectController().initCreate();
	}

	private onCreateFromMessageMatched(oEvent: Event): void {
		const sMessageId = (oEvent.getParameter("arguments") as { messageId: string }).messageId;
		this.setLayout("TwoColumnsMidExpanded");
		this.getObjectController().initCreateFromMessage(sMessageId);
	}

	private onCreateFromSignalMatched(oEvent: Event): void {
		const sSignalId = (oEvent.getParameter("arguments") as { signalId: string }).signalId;
		this.setLayout("TwoColumnsMidExpanded");
		this.getObjectController().initCreateFromSignal(sSignalId);
	}

	private onEditMatched(oEvent: Event): void {
		const sFlowId = (oEvent.getParameter("arguments") as { flowId: string }).flowId;
		this.setLayout("TwoColumnsMidExpanded");
		this.getObjectController().initEdit(sFlowId);
	}

	public onCloseColumn(): void {
		this.getRouter().navTo("v2EngagementFlows");
	}
}
