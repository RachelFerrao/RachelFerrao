sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";


  return Controller.extend("orderitem.controller.OrderList", {
    oninit:function(){
      debugger;
    },
    onOrderSelect: function (oEvent) {

      debugger;
      var oSelectedItem = oEvent.getSource().getSelectedItem();

      if (!oSelectedItem) {
        console.error("No list item in event");
        return;
      }

      var oCtx = oSelectedItem.getBindingContext();
      if (!oCtx) {
        console.error("No binding context found");
        return;
      }

      var sOrderId = oCtx.getProperty("order_id");
      console.log("Selected Order ID:", sOrderId);

      console.log("Navigating to OrderDetails with orderId:", sOrderId);

      var oRouter = this.getOwnerComponent().getRouter();
      console.log("Router object:", oRouter);

      oRouter.navTo("OrderDetails", { orderId: sOrderId });
    }
  });
});
