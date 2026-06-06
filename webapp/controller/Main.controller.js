sap.ui.define(["./BaseController", "sap/m/MessageBox", "sap/m/MessagePopover", "sap/m/MessageItem", "sap/m/MessageToast"	], 
	function (BaseController, MessageBox, MessagePopover, MessageItem, MessageToast) {
	"use strict";

	return BaseController.extend("com.uit.kk.firstapp.controller.Main", {

		onInit: function () {
			//this._oBundle = this.getResourceBundle();
			this._initMessagePopover();
		},

		onFieldChange: function (oEvent) {
			var oInput = oEvent.getSource();
			var sValue = oEvent.getParameter("value") || "";
			if (!sValue.trim()) {
				oInput.setValueState("Error");
				oInput.setValueStateText(this._oBundle.getText("valRequired"));
			} else {
				oInput.setValueState("Success");
				oInput.setValueStateText("");
			}
		},


		onResetValidation: function () {
			["valFirstName", "valLastName", "valEmail", "valPhone"].forEach(function (sId) {
				var oInput = this.byId(sId);
				if (oInput) {
					oInput.setValue("");
					oInput.setValueState("None");
					oInput.setValueStateText("");
				}
			}.bind(this));

			this._updateMessages([]);
			MessageToast.show("Formulaire réinitialisé.");
		},

		onValidateAndSave: function () {
			var bValid = true;
			var aErrors = [];

			// Liste des champs obligatoires avec leurs IDs et labels
			var aRequired = [
				{ id: "valFirstName", label: "Prénom" },
				{ id: "valLastName", label: "Nom" },
				{ id: "valEmail", label: "Email" }
			];

			// Vérifier chaque champ obligatoire
			aRequired.forEach(function (oField) {
				var oInput = this.byId(oField.id);
				var sValue = oInput.getValue().trim();

				if (!sValue) {
					oInput.setValueState("Error");
					oInput.setValueStateText(this._oBundle.getText("valRequired"));
					aErrors.push(oField.label + " : " + this._oBundle.getText("valRequired"));
					bValid = false;
				}
			}.bind(this));

			// Vérifier l'email spécifiquement
			var oEmailInput = this.byId("valEmail");
			var sEmail = oEmailInput.getValue().trim();
			var rEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if (sEmail && !rEmail.test(sEmail)) {
				oEmailInput.setValueState("Error");
				oEmailInput.setValueStateText(this._oBundle.getText("valEmailInvalid"));
				aErrors.push("Email : " + this._oBundle.getText("valEmailInvalid"));
				bValid = false;
			}

			// Mettre à jour le MessagePopover
			this._updateMessages(aErrors);

			if (bValid) {
				MessageBox.success(this._oBundle.getText("msgSaveSuccess"), {
					title: "Succès",
					onClose: function () {
						this.onResetValidation();
					}.bind(this)
				});
			} else {
				// Ouvrir le MessagePopover pour lister les erreurs
				this._oMessagePopover.openBy(this.byId("messagePopoverBtn"));
				MessageToast.show(this._oBundle.getText("msgSaveError"), { duration: 4000 });
			}
		},

		onOpenMessagePopover: function (oEvent) {
			this._oMessagePopover.toggle(oEvent.getSource());
		},

		_initMessagePopover: function () {
			this._oMessagePopover = new MessagePopover({
				items: {
					path: "/messages",
					template: new MessageItem({
						title: "{title}",
						description: "{description}",
						type: "{type}",
						subtitle: "{subtitle}",
					}),
				},
				activeTitlePress: function () {
					MessageToast.show("Navigation vers le champ concerné");
				},
			});

			// Lier le MessagePopover à la vue pour qu'il hérite du modèle
			this.getView().addDependent(this._oMessagePopover);
		},
	});
});
