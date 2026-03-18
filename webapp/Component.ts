import UIComponent from "sap/ui/core/UIComponent";
import models from "./model/models";
import Device from "sap/ui/Device";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace com.sap.orchestrationstudio
 */
export default class Component extends UIComponent {
	public static metadata = {
		manifest: "json",
		interfaces: ["sap.ui.core.IAsyncContentCreation"]
	};

	private contentDensityClass: string;
	public dataLoaded: Promise<void>;

	public init(): void {
		super.init();

		this.setModel(models.createDeviceModel(), "device");

		// Load application data
		const oDataModel = new JSONModel();
		const oMessagesPromise = fetch("./model/data/messages.json").then(r => r.json());
		const oFlowsPromise = fetch("./model/data/engagementFlows.json").then(r => r.json());
		const oTemplatesPromise = fetch("./model/data/emailTemplates.json").then(r => r.json());
		const oSignalsPromise = fetch("./model/data/signals.json").then(r => r.json());

		this.dataLoaded = Promise.all([oMessagesPromise, oFlowsPromise, oTemplatesPromise, oSignalsPromise]).then(([messages, engagementFlows, emailTemplates, signals]) => {
			oDataModel.setData({ messages, engagementFlows, emailTemplates, signals });
		});
		oDataModel.setSizeLimit(200);
		this.setModel(oDataModel, "data");

		this.getRouter().initialize();
	}

	public getContentDensityClass(): string {
		if (this.contentDensityClass === undefined) {
			if (document.body.classList.contains("sapUiSizeCozy") || document.body.classList.contains("sapUiSizeCompact")) {
				this.contentDensityClass = "";
			} else if (!Device.support.touch) {
				this.contentDensityClass = "sapUiSizeCompact";
			} else {
				this.contentDensityClass = "sapUiSizeCozy";
			}
		}
		return this.contentDensityClass;
	}
}
