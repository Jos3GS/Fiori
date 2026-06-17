sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("com.example.fiori.proyectoprueba.controller.myView", {
        onInit() {
        },

        onSayHello: function(){
            MessageBox.information("Hello World!");
        }
    });
});