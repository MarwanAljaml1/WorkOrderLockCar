var WorkOrderLockCar = WorkOrderLockCar || {};
 
WorkOrderLockCar.Form = {
    // 1. This runs when the form first opens
    onLoad: function (executionContext) {
        var formContext = executionContext.getFormContext();
 
        WorkOrderLockCar.Form.lockAssetField(formContext);
 
        formContext.data.entity.addOnPostSave(WorkOrderLockCar.Form.onPostSave);
    },
 
    onPostSave: function (executionContext) {
        var formContext = executionContext.getFormContext();
        var assetField = formContext.getAttribute("msdyn_customerasset");
 
        // If the field has data, lock it and close the form
        if (assetField && assetField.getValue() != null) {
            // Lock the field
            WorkOrderLockCar.Form.lockAssetField(formContext);
            // Close the form
            console.log("DEBUG: Customer Asset has data. Closing form after save.");
            formContext.ui.close();
        } else {
            console.log("DEBUG: Customer Asset is empty. Form saved but staying open.");
            // If you want the form to close ALWAYS (even if empty), 
            // just move the formContext.ui.close() outside of this IF statement.
        }
    },
 
    lockAssetField: function (formContext) {
        var assetField = formContext.getAttribute("msdyn_customerasset");
        var assetControl = formContext.getControl("msdyn_customerasset");
 
        if (assetField && assetControl && assetField.getValue() != null) {
            // Lock it (Read-Only)
            assetControl.setDisabled(true);
            console.log("DEBUG: Locked msdyn_customerasset field.");
        }
    }
};