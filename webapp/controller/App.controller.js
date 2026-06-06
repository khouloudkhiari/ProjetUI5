sap.ui.define(["./BaseController", "sap/ui/model/json/JSONModel", "sap/m/MessageToast"], function (BaseController, JSONModel, MessageToast, MessagePopover, MessageItem) {
	"use strict";

	return BaseController.extend("com.uit.kk.firstapp.controller.App", {
		onInit: function () {

			var oModel = new JSONModel({
				form: {
					quantity: 30
				},
				selectedCity: "toulouse",
				recipient: {
					name: "Étudiant UI5",
				},
				user: {
					name: "Alice",
					age: 22,
				},
				items: [
					{ id: 1, title: "Laptop Pro", price: 1299.99 },
					{ id: 2, title: "Wireless Mouse", price: 29.99 },
					{ id: 3, title: "Mechanical KB", price: 149.9 },
				],
			});


			// apply content density mode to root view
			this.getView().addStyleClass(
				this.getOwnerComponent().getContentDensityClass()
			);
			console.log("App controller initialized");
			// Méthode 1 : avec données initiales (objet JavaScript)
			//var oModel = new sap.ui.model.json.JSONModel({
			/*var oModel = new JSONModel({

				user: {
					name: "Alice",
					age: 25,
					active: true
				},
				products: [
					{ id: 1, name: "Laptop", price: 999 },
					{ id: 2, name: "Keyboard", price: 79 }
				],
				count: 2
			});
			this.getView().setModel(oModel);
		},*/


			// Méthode 2 : vide, puis alimenté plus tard
			/*var oModel = new JSONModel({
				user: {
					name: "Alice",
					age: 25,
					email: "alice@example.com",
					active: true
				},
				products: [
					{ id: 1, name: "Laptop", price: 999 },
					{ id: 2, name: "Keyboard", price: 79 }
				],
			});*/

			this._oBundle = this.getResourceBundle();
			var sMsg = this._oBundle.getText("msgHello", ["Alice"]);
			console.log(sMsg);
			this.getView().setModel(oModel);

			var sEmail = oModel.getProperty("/user/email");
			//MessageToast.show(sEmail ? "Email : " + sEmail : "Email non renseigné");
			//$(".sapMMessageToast").addClass("myMessageToast");
			
		
		},
		onAfterRendering: function () {
			console.log("App view rendered");
			this.onGetUser();
		},
		onBeforeRendering: function () {
			console.log("App view about to render");
		},

		onGetUser: function () {
			var oModel = this.getView().getModel("myModel");
			oModel.setProperty("/user/age", 30);
			var oUser = oModel.getProperty("/user/age");
			console.log("User :", oUser);
		},

		onAddItem: function () {
			var oModel = this.getView().getModel("myModel");
			var aItems = oModel.getProperty("/products");

			oModel.setProperty("/products", aItems.concat([{
				id: aItems.length + 1,
				name: "Nouvel Item",
				price: 49.99
			}]));
		},

		onRemoveLastItem: function () {
			var oModel = this.getView().getModel();
			var aItems = oModel.getProperty("/products");

			if (aItems.length === 0) {
				MessageToast.show("La liste est déjà vide.");
				return;
			}
			var sRemovedTitle = aItems[aItems.length - 1].name;
			oModel.setProperty("/products", aItems.slice(0, -1));

			MessageToast.show("'" + sRemovedTitle + "' supprimé.");
		},

    
		// Méthode 3 : depuis une URL (chargement asynchrone)
		//var oModel = new JSONModel();
		//oModel.loadData("data/products.json");

	});
});
