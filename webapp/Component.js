sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel",
  "sap/ui/model/resource/ResourceModel"
], function (UIComponent, JSONModel, ResourceModel) {
  "use strict";

  return UIComponent.extend("orderitem.Component", {
    metadata: {
      manifest: "json"
    },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);

      // Load JSON model globally
      var oModel = new JSONModel(sap.ui.require.toUrl("orderitem/model/orders.json"));
this.setModel(oModel);
  

  oModel.attachRequestCompleted(function () {
  console.log("JSON model loaded:", oModel.getData());
});

      // Initialize router
      this.getRouter().initialize();
    }
  });
});
