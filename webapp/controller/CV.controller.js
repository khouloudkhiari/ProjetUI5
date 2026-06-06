sap.ui.define([
    "sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.uit.kk.firstapp.controller.CV", {
        onInit: function () {
            console.log("Le contrôleur du CV est initialisé avec succès !");

            var sPath = sap.ui.require.toUrl("com/uit/kk/firstapp/model/resumeData.json");
            var oModelkh = new JSONModel();
            oModelkh.loadData(sPath);
            this.getView().setModel(oModelkh, "cvModel");

            console.log("Données du CV chargées dynamiquement depuis le JSON.");
        },


        onDownloadCV: function () {

            var sPdfPath = sap.ui.require.toUrl(
                "com/uit/kk/firstapp/model/CV_Khouloud_Khiari.pdf"
            );

            var oAnchor = document.createElement("a");
            oAnchor.href = sPdfPath;

            // IMPORTANT: ne pas ouvrir nouvel onglet
            oAnchor.setAttribute("download", "CV_Khouloud_Khiari.pdf");

            document.body.appendChild(oAnchor);
            oAnchor.click();
            document.body.removeChild(oAnchor);
        }


    });
});