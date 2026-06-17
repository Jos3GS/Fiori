sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/example/fiori/proyectoprueba/model/models",
    "sap/ui/Device",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, Device, JSONModel) => {
    "use strict";

    return UIComponent.extend("com.example.fiori.proyectoprueba.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            var oDeviceModel = new JSONModel(Device);
            oDeviceModel.setDefaultBindingMode("OneWay");
            this.setModel(oDeviceModel, "device");

            // enable routing
            this.getRouter().initialize();
        },

        getContentDensityClass: function () {
  if (!this._sContentDensityClass) {
        if (Device.support.touch) {
            this._sContentDensityClass = "sapUiSizeCozy";
        } else {
            this._sContentDensityClass = "sapUiSizeCompact";
        }
    }
        return this._sContentDensityClass;
    }
    });
});