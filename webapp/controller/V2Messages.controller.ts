import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Event from "sap/ui/base/Event";
import View from "sap/ui/core/mvc/View";
import V2MessagesList from "./V2MessagesList.controller";
import V2MessageDetail from "./V2MessageDetail.controller";

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class V2Messages extends BaseController {
	public onInit(): void {
		const oLayoutModel = new JSONModel({ layout: "OneColumn" });
		this.getView().setModel(oLayoutModel, "v2MsgLayoutModel");

		const oRouter = this.getRouter();
		oRouter.getRoute("v2Messages").attachPatternMatched(this.onListMatched, this);
		oRouter.getRoute("v2MessageDisplay").attachPatternMatched(this.onDisplayMatched, this);
	}

	private getListController(): V2MessagesList {
		const oListView = this.byId("v2MsgListView") as View;
		return oListView.getController() as unknown as V2MessagesList;
	}

	private getDetailController(): V2MessageDetail {
		const oDetailView = this.byId("v2MsgDetailView") as View;
		return oDetailView.getController() as unknown as V2MessageDetail;
	}

	private setLayout(sLayout: string): void {
		const oLayoutModel = this.getView().getModel("v2MsgLayoutModel") as JSONModel;
		oLayoutModel.setProperty("/layout", sLayout);
	}

	private onListMatched(): void {
		this.setLayout("OneColumn");
		this.getListController().onRouteMatched();
	}

	private onDisplayMatched(oEvent: Event): void {
		const sMessageId = (oEvent.getParameter("arguments") as { messageId: string }).messageId;
		this.setLayout("TwoColumnsMidExpanded");
		this.getListController().setActiveItemId(sMessageId);
		this.getDetailController().initDisplay(sMessageId);
	}

	public onCloseColumn(): void {
		this.getRouter().navTo("v2Messages");
	}
}
