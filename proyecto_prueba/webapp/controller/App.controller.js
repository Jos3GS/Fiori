sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("com.example.fiori.proyectoprueba.controller.App", {
      onInit() {
        this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());
      }
  });
});