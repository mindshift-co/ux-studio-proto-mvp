import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import Event from "sap/ui/base/Event";
import View from "sap/ui/core/mvc/View";
import V2SignalsList from "./V2SignalsList.controller";
import V2SignalDetail from "./V2SignalDetail.controller";

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class V2Signals extends BaseController {
	public onInit(): void {
		const oLayoutModel = new JSONModel({ layout: "OneColumn" });
		this.getView().setModel(oLayoutModel, "v2SigLayoutModel");

		const oRouter = this.getRouter();
		oRouter.getRoute("v2Signals").attachPatternMatched(this.onListMatched, this);
		oRouter.getRoute("v2SignalDisplay").attachPatternMatched(this.onDisplayMatched, this);
	}

	private getListController(): V2SignalsList {
		const oListView = this.byId("v2SigListView") as View;
		return oListView.getController() as unknown as V2SignalsList;
	}

	private getDetailController(): V2SignalDetail {
		const oDetailView = this.byId("v2SigDetailView") as View;
		return oDetailView.getController() as unknown as V2SignalDetail;
	}

	private setLayout(sLayout: string): void {
		const oLayoutModel = this.getView().getModel("v2SigLayoutModel") as JSONModel;
		oLayoutModel.setProperty("/layout", sLayout);
	}

	private onListMatched(): void {
		this.setLayout("OneColumn");
		this.getListController().onRouteMatched();
	}

	private onDisplayMatched(oEvent: Event): void {
		const sSignalId = (oEvent.getParameter("arguments") as { signalId: string }).signalId;
		this.setLayout("TwoColumnsMidExpanded");
		this.getListController().setActiveItemId(sSignalId);
		this.getDetailController().initDisplay(sSignalId);
	}

	public onCloseColumn(): void {
		this.getRouter().navTo("v2Signals");
	}
}
