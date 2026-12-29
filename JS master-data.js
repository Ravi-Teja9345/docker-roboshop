// master-data.js

const masterData = {
    users: [
        {
            id: 1,
            name: "Ravi",
            email: "ravi@gmail.com",
            role: "Admin",
            status: "Active"
        },
        {
            id: 2,
            name: "Teja",
            email: "teja@gmail.com",
            role: "User",
            status: "Active"
        }
    ],

    departments: [
        { id: 1, name: "IT" },
        { id: 2, name: "HR" },
        { id: 3, name: "Finance" }
    ],

    roles: [
        { id: 1, name: "Admin" },
        { id: 2, name: "Manager" },
        { id: 3, name: "Employee" }
    ]
};

// Export master data
if (typeof module !== "undefined" && module.exports) {
    module.exports = masterData;
}