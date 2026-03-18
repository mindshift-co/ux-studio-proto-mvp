import BaseController from "./BaseController";
import JSONModel from "sap/ui/model/json/JSONModel";
import { SideNavigation$ItemSelectEvent } from "sap/tnt/SideNavigation";
import ToolPage from "sap/tnt/ToolPage";

/**
 * @namespace com.sap.orchestrationstudio.controller
 */
export default class App extends BaseController {
	public onInit(): void {
		this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());

		const oViewModel = new JSONModel({
			selectedKey: "dashboard"
		});
		this.getView().setModel(oViewModel, "viewModel");

		// Sync side nav selection with route changes
		const oRouter = this.getRouter();
		oRouter.getRoute("dashboard").attachPatternMatched(() => this.onRouteMatched("dashboard"), this);
		oRouter.getRoute("engagementFlows").attachPatternMatched(() => this.onRouteMatched("engagementFlows"), this);
		oRouter.getRoute("engagementFlowCreate").attachPatternMatched(() => this.onRouteMatched("engagementFlows"), this);
		oRouter.getRoute("engagementFlowCreateFromMessage").attachPatternMatched(() => this.onRouteMatched("engagementFlows"), this);
		oRouter.getRoute("engagementFlowCreateFromSignal").attachPatternMatched(() => this.onRouteMatched("engagementFlows"), this);
		oRouter.getRoute("engagementFlowEdit").attachPatternMatched(() => this.onRouteMatched("engagementFlows"), this);
		oRouter.getRoute("messages").attachPatternMatched(() => this.onRouteMatched("messages"), this);
		oRouter.getRoute("signals").attachPatternMatched(() => this.onRouteMatched("signals"), this);
	}

	private onRouteMatched(sKey: string): void {
		(this.getView().getModel("viewModel") as JSONModel).setProperty("/selectedKey", sKey);
	}

	public onMenuButtonPress(): void {
		const oToolPage = this.byId("toolPage") as ToolPage;
		oToolPage.setSideExpanded(!oToolPage.getSideExpanded());
	}

	public onSideNavSelect(oEvent: SideNavigation$ItemSelectEvent): void {
		const oItem = oEvent.getParameter("item");
		const sKey = oItem.getKey();

		switch (sKey) {
			case "dashboard":
				this.getRouter().navTo("dashboard");
				break;
			case "engagementFlows":
				this.getRouter().navTo("engagementFlows");
				break;
			case "messages":
				this.getRouter().navTo("messages");
				break;
			case "signals":
				this.getRouter().navTo("signals");
				break;
			default:
				break;
		}
	}
}
