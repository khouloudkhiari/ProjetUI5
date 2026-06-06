sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.uit.kk.firstapp",
		defaults: {
			page: "ui5://test-resources/com/uit/kk/firstapp/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "com/uit/kk/firstapp/",
				never: "test-resources/com/uit/kk/firstapp/"
			},
			loader: {
				paths: {
					"com/uit/kk/firstapp": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.uit.kk.firstapp"
			},
			"integration/opaTests": {
				title: "Integration tests for com.uit.kk.firstapp"
			}
		}
	};
});
