function validateForm() {
    let customer = document.forms["customer-form"]["customer"].value;
    document.forms["customer-form"]["customer"].value = customer.trim();
    if (customer.trim() == "") {
        alert("Name is empty!");
        return false;
    }

    return true;
}