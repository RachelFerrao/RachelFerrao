sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, Filter, FilterOperator) {
  "use strict";

  return Controller.extend("orderitem.controller.OrderDetails", {
    onInit: function () {
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("OrderDetails").attachPatternMatched(this._onRouteMatched, this);
    },
    
    _onRouteMatched: function (oEvent) {
      var sOrderId = oEvent.getParameter("arguments").orderId;
      var oModel = this.getView().getModel();

      // Bind order header data
      var oOrder = oModel.getProperty("/orders").find(order => order.order_id === sOrderId);
      this.getView().bindElement({
        path: "/orders/" + oModel.getProperty("/orders").indexOf(oOrder)
      });

      // Filter order items table
      var oTable = this.byId("orderItemsTable"); // give Table id="orderItemsTable" in view
      var oFilter = new Filter("order_id", FilterOperator.EQ, sOrderId);
      oTable.getBinding("items").filter([oFilter]);
    }
  });
});
