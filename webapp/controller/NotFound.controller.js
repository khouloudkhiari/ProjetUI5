sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], function (Controller, History) {
    "use strict";

    return Controller.extend("com.uit.kk.firstapp.controller.NotFound", {
        
        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                // Si l'utilisateur a un historique de navigation, on le renvoie en arrière
                window.history.go(-1);
            } else {
                // Sinon, on le redirige par défaut vers la route du CV
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("cv", {}, true);
            }
        }

    });
});