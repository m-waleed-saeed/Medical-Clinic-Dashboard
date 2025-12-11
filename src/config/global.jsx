window.verify = {
    cnic: { pattern: /^\d{5}-\d{7}-\d{1}$/, message: "Format: XXXXX-XXXXXXX-X" },
    phone: { pattern: /^(03\d{2}-\d{7}|03\d{9})$/, message: "Invalid Pakistani phone number." },
    email: { pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: "Invalid email format." }
};

window.onlyNumber = function (value = "") { return value.replace(/[^0-9-]/g, "") };

window.feeTypeOptions = ["consultation", "registration", "examination", "treatment", "lab", "medicine", "other",].map((v) => ({ value: v, label: v.charAt(0).toUpperCase() + v.slice(1) }));