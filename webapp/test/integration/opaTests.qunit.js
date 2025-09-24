/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["orderitem/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
