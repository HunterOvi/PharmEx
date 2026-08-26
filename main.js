const { app, BrowserWindow, ipcMain } = require("electron");
const db = require("./db");


// ==========================================
// CREATE WINDOW
// ==========================================

function createWindow() {

    const win =
        new BrowserWindow({

            width: 1450,

            height: 900,

            minWidth: 1100,

            minHeight: 700,

            webPreferences: {

                nodeIntegration: true,

                contextIsolation: false

            }

        });


    win.loadFile(
        "login.html"
    );

}


// ==========================================
// LOGIN
// ==========================================

ipcMain.handle(
    "login",
    async function (
        event,
        credentials
    ) {

        const username =
            String(
                credentials?.username || ""
            ).trim();

        const password =
            String(
                credentials?.password || ""
            );

        try {

            const [rows] =
                await db.query(
                    `
                    SELECT
                        id,
                        username,
                        password,
                        role
                    FROM users
                    WHERE username = ?
                    AND password = ?
                    LIMIT 1
                    `,
                    [
                        username,
                        password
                    ]
                );


            if (
                rows.length === 0
            ) {

                return {

                    success: false,

                    message:
                        "Invalid username or password."

                };

            }


            const user =
                rows[0];


            return {

                success: true,

                user: {

                    id:
                        user.id,

                    username:
                        user.username,

                    role:
                        user.role

                }

            };

        }
        catch (error) {

            console.error(
                "Login error:",
                error
            );


            return {

                success: false,

                message:
                    "Unable to login."

            };

        }

    }
);

// ==========================================
// USERS
// ==========================================

ipcMain.handle(
    "get-users",
    async function () {

        try {

            const [users] =
                await db.query(
                    `SELECT
                        id,
                        username,
                        password,
                        role
                     FROM users
                     ORDER BY id DESC`
                );


            return {

                success: true,

                users:
                    users

            };

        } catch (error) {

            console.error(
                "Error getting users:",
                error
            );


            return {

                success: false,

                users: [],

                message:
                    "Unable to load users."

            };

        }

    }
);

// ==========================================
// MEDICINES
// ==========================================

ipcMain.handle(
    "get-medicines",
    async function () {

        try {

            const [rows] =
                await db.query(
                    "SELECT * FROM medicines"
                );

            const medicines =
                rows.map(
                    function (medicine) {

                        return {

                            id:
                                medicine.id,

                            name:
                                medicine.name,

                            category:
                                medicine.category,

                            batchNumber:
                                medicine.batch_no,

                            quantity:
                                medicine.quantity,

                            price:
                                medicine.price,

                            purchasePrice:
                                medicine.purchase_price,

                            lowStockLimit:
                                medicine.low_stock,

                            expiryDate:
                                medicine.expiry_date

                        };

                    }
                );


            return {

                success: true,

                medicines:
                    medicines

            };

        } catch (error) {

            console.error(
                "Error getting medicines:",
                error
            );


            return {

                success: false,

                medicines: [],

                message:
                    "Unable to load medicines."

            };

        }

    }
);


// ADD MEDICINE

ipcMain.handle(
    "add-medicine",
    async function (
        event,
        medicine
    ) {

        try {

            if (!medicine) {

                return {
                    success: false,
                    message: "Invalid medicine."
                };

            }

            const [result] =
                await db.query(
                    `INSERT INTO medicines
                    (name, category, batch_no, quantity, price, purchase_price, low_stock, expiry_date)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                    [
                        medicine.name,
                        medicine.category || "",
                        medicine.batch_no || medicine.batchNumber || "",
                        Number(medicine.quantity) || 0,
                        Number(medicine.price) || 0,
                        Number(medicine.purchase_price) || Number(medicine.purchasePrice) || 0,
                        Number(medicine.low_stock) || Number(medicine.lowStock) || 10,
                        medicine.expiry_date || medicine.expiryDate || null
                    ]
                );

            const newMedicine = {
                ...medicine,
                id: result.insertId
            };

            return {

                success: true,

                medicine: newMedicine,

                message:
                    "Medicine added successfully."

            };

        } catch (error) {

            console.error(
                "Error adding medicine:",
                error
            );

            return {

                success: false,

                message:
                    "Unable to save medicine."

            };

        }

    }
);

// UPDATE MEDICINE

ipcMain.handle(
    "update-medicine",
    async function (
        event,
        updatedMedicine
    ) {

        try {

            if (!updatedMedicine || !updatedMedicine.id) {

                return {
                    success: false,
                    message: "Invalid medicine."
                };

            }

            const [result] =
                await db.query(
                    `UPDATE medicines
                     SET
                        name = ?,
                        category = ?,
                        batch_no = ?,
                        quantity = ?,
                        price = ?,
                        purchase_price = ?,
                        low_stock = ?,
                        expiry_date = ?
                     WHERE id = ?`,
                    [
                        updatedMedicine.name,
                        updatedMedicine.category || "",
                        updatedMedicine.batch_no || updatedMedicine.batchNumber || "",
                        Number(updatedMedicine.quantity) || 0,
                        Number(updatedMedicine.price) || 0,
                        Number(updatedMedicine.purchase_price) || Number(updatedMedicine.purchasePrice) || 0,
                        Number(updatedMedicine.low_stock) || Number(updatedMedicine.lowStock) || 10,
                        updatedMedicine.expiry_date || updatedMedicine.expiryDate || null,
                        updatedMedicine.id
                    ]
                );

            if (result.affectedRows === 0) {

                return {
                    success: false,
                    message: "Medicine not found."
                };

            }

            return {

                success: true,

                message:
                    "Medicine updated successfully."

            };

        } catch (error) {

            console.error(
                "Error updating medicine:",
                error
            );

            return {

                success: false,

                message:
                    "Unable to update medicine."

            };

        }

    }
);


// DELETE MEDICINE

ipcMain.handle(
    "delete-medicine",
    async function (
        event,
        id
    ) {

        try {

            const [result] =
                await db.query(
                    "DELETE FROM medicines WHERE id = ?",
                    [id]
                );

            if (result.affectedRows === 0) {

                return {

                    success: false,

                    message:
                        "Medicine not found."

                };

            }

            return {

                success: true,

                message:
                    "Medicine deleted successfully."

            };

        } catch (error) {

            console.error(
                "Error deleting medicine:",
                error
            );

            // Medicine is being used in purchases or sales
            if (error.errno === 1451) {

                return {

                    success: false,

                    message:
                        "Cannot delete this medicine because it has purchase or sales history."

                };

            }

            return {

                success: false,

                message:
                    "Unable to delete medicine."

            };

        }

    }
);


// ==========================================
// SALES
// ==========================================

ipcMain.handle(
    "get-sales",
    async function () {

        try {

            const [sales] =
                await db.query(
                    `SELECT
    sales.*,
    medicines.name AS medicine_name
 FROM sales
 LEFT JOIN medicines
    ON sales.medicine_id = medicines.id
 ORDER BY sales.sale_date DESC`
                );

            return {

                success: true,

                sales: sales

            };

        } catch (error) {

            console.error(
                "Error getting sales:",
                error
            );

            return {

                success: false,

                sales: [],

                message:
                    "Unable to load sales."

            };

        }

    }
);


// ADD SALE

ipcMain.handle(
    "add-sale",
    async function (
        event,
        sale
    ) {

        let connection;

        try {

            // CHECK SALE

            if (
                !sale ||
                !Array.isArray(sale.items) ||
                sale.items.length === 0
            ) {

                return {
                    success: false,
                    message: "No medicines in the sale."
                };

            }


            // CREATE SALE ID

            const saleId =
                sale.id || Date.now();


            // CONNECT TO DATABASE

            connection =
                await db.getConnection();


            // START TRANSACTION

            await connection.beginTransaction();


            // CHECK STOCK

            for (
                const soldItem of sale.items
            ) {

                const [rows] =
                    await connection.query(
                        "SELECT * FROM medicines WHERE id = ? FOR UPDATE",
                        [soldItem.id]
                    );


                if (rows.length === 0) {

                    throw new Error(
                        `Medicine "${soldItem.name}" was not found.`
                    );

                }


                const medicine =
                    rows[0];


                const currentStock =
                    Number(
                        medicine.quantity
                    ) || 0;


                const soldQuantity =
                    Number(
                        soldItem.quantity
                    ) || 0;


                if (soldQuantity <= 0) {

                    throw new Error(
                        "Invalid medicine quantity."
                    );

                }


                if (
                    soldQuantity >
                    currentStock
                ) {

                    throw new Error(
                        `${medicine.name} has only ${currentStock} in stock.`
                    );

                }

            }


            // SALE DATE

            const saleDate =
                sale.date
                    ? new Date(sale.date)
                    : new Date();


            // SAVE SALE + REDUCE STOCK

            for (
                const soldItem of sale.items
            ) {

                const quantity =
                    Number(
                        soldItem.quantity
                    ) || 0;


                const price =
                    Number(
                        soldItem.price
                    ) || 0;


                const total =
                    quantity * price;


                // SAVE SALE

                await connection.query(
                    `INSERT INTO sales
                    (
                        medicine_id,
                        quantity,
                        price,
                        total,
                        sale_date,
                        customer_name,
                        payment_method,
                        sale_id
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                    [
                        soldItem.id,
                        quantity,
                        price,
                        total,
                        saleDate,
                        sale.customerName ||
                        "Walk-in Customer",
                        sale.paymentMethod ||
                        "Cash",
                        saleId
                    ]
                );


                // REDUCE STOCK

                await connection.query(
                    `UPDATE medicines
                     SET quantity = quantity - ?
                     WHERE id = ?`,
                    [
                        quantity,
                        soldItem.id
                    ]
                );

            }


            // EVERYTHING SUCCESSFUL

            await connection.commit();


            return {

                success: true,

                sale: sale,

                message:
                    "Sale completed successfully."

            };


        } catch (error) {

            // CANCEL ALL DATABASE CHANGES

            if (connection) {

                await connection.rollback();

            }


            console.error(
                "Error adding sale:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to complete sale."

            };

        } finally {

            // RELEASE DATABASE CONNECTION

            if (connection) {

                connection.release();

            }

        }

    }
);


// DELETE SALE
// DELETES SALE RECORD ONLY

ipcMain.handle(
    "delete-sale",
    async function (
        event,
        id
    ) {

        let connection;

        try {

            connection =
                await db.getConnection();


            const [result] =
                await connection.query(
                    `DELETE FROM sales
                     WHERE id = ?`,
                    [id]
                );


            if (
                result.affectedRows === 0
            ) {

                return {

                    success: false,

                    message:
                        "Sale not found."

                };

            }


            return {

                success: true,

                message:
                    "Sale deleted successfully."

            };


        } catch (error) {

            console.error(
                "Error deleting sale:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to delete sale."

            };

        } finally {

            if (connection) {

                connection.release();

            }

        }

    }
);

// ==========================================
// PURCHASES
// ==========================================

ipcMain.handle(
    "get-purchases",
    async function () {

        try {

            const [purchases] =
                await db.query(
                    `SELECT
                        id,
                        medicine_id,
                        supplier_id,
                        quantity,
                        price AS unitCost,
                        total,
                        purchase_date AS date,
                        medicine_name AS medicineName,
                        supplier_name AS supplierName,
                        batch_no AS batchNumber,
                        expiry_date AS expiryDate
                     FROM purchases
                     ORDER BY purchase_date DESC`
                );

            return {
                success: true,
                purchases: purchases
            };

        } catch (error) {

            console.error(
                "Error getting purchases:",
                error
            );

            return {
                success: false,
                purchases: [],
                message:
                    "Unable to load purchases."
            };

        }

    }
);


// ADD PURCHASE
// PURCHASE = RECORD ONLY
// DOES NOT UPDATE INVENTORY

ipcMain.handle(
    "add-purchase",
    async function (
        event,
        purchase
    ) {

        let connection;

        try {

            // CHECK PURCHASE

            if (!purchase) {

                return {
                    success: false,
                    message:
                        "Invalid purchase."
                };

            }


            const medicineName =
                String(
                    purchase.medicineName || ""
                ).trim();


            const supplierName =
                String(
                    purchase.supplierName || ""
                ).trim();


            const batchNumber =
                String(
                    purchase.batchNumber || ""
                ).trim();


            const quantity =
                Number(
                    purchase.quantity
                ) || 0;


            const unitCost =
                Number(
                    purchase.unitCost
                ) || 0;


            const total =
                quantity *
                unitCost;


            const expiryDate =
                purchase.expiryDate ||
                null;


            const purchaseDate =
                purchase.date ||
                new Date()
                    .toISOString()
                    .split("T")[0];


            // VALIDATION

            if (!medicineName) {

                return {
                    success: false,
                    message:
                        "Medicine name is required."
                };

            }


            if (!supplierName) {

                return {
                    success: false,
                    message:
                        "Supplier name is required."
                };

            }


            if (quantity <= 0) {

                return {
                    success: false,
                    message:
                        "Quantity must be greater than 0."
                };

            }


            if (unitCost < 0) {

                return {
                    success: false,
                    message:
                        "Invalid unit cost."
                };

            }


            // CONNECT DATABASE

            connection =
                await db.getConnection();


            // SAVE PURCHASE RECORD ONLY

            const [result] = await connection.query(
                `INSERT INTO purchases
                (
                    medicine_name,
                    supplier_name,
                    batch_no,
                    quantity,
                    price,
                    total,
                    expiry_date,
                    purchase_date
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    medicineName,
                    supplierName,
                    batchNumber,
                    quantity,
                    unitCost,
                    total,
                    expiryDate,
                    purchaseDate
                ]
            );


            return {

                success: true,

                purchase: {

                    id:
                        result.insertId,

                    medicineName:
                        medicineName,

                    supplierName:
                        supplierName,

                    batchNumber:
                        batchNumber,

                    quantity:
                        quantity,

                    unitCost:
                        unitCost,

                    total:
                        total,

                    expiryDate:
                        expiryDate,

                    date:
                        purchaseDate

                },

                message:
                    "Purchase record saved successfully."

            };


        } catch (error) {

            console.error(
                "Error adding purchase:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to save purchase record."

            };

        } finally {

            if (connection) {

                connection.release();

            }

        }

    }
);

// UPDATE PURCHASE

// UPDATE PURCHASE

ipcMain.handle(
    "update-purchase",
    async function (
        event,
        updatedPurchase
    ) {

        try {

            if (
                !updatedPurchase ||
                !updatedPurchase.id
            ) {

                return {

                    success: false,

                    message:
                        "Invalid purchase."

                };

            }


            const medicineName =
                String(
                    updatedPurchase.medicineName ||
                    ""
                ).trim();


            const supplierName =
                String(
                    updatedPurchase.supplierName ||
                    ""
                ).trim();


            const batchNumber =
                String(
                    updatedPurchase.batchNumber ||
                    ""
                ).trim();


            const quantity =
                Number(
                    updatedPurchase.quantity
                ) || 0;


            const unitCost =
                Number(
                    updatedPurchase.unitCost
                ) || 0;


            const total =
                quantity *
                unitCost;


            const purchaseDate =
                updatedPurchase.date
                    ? new Date(
                        updatedPurchase.date +
                        "T00:00:00"
                    )
                    : new Date();


            const [result] =
                await db.query(
                    `UPDATE purchases
                     SET
                        medicine_name = ?,
                        supplier_name = ?,
                        batch_no = ?,
                        quantity = ?,
                        price = ?,
                        total = ?,
                        purchase_date = ?,
                        expiry_date = ?
                     WHERE id = ?`,
                    [
                        medicineName,

                        supplierName,

                        batchNumber,

                        quantity,

                        unitCost,

                        total,

                        purchaseDate,

                        updatedPurchase.expiryDate ||
                        null,

                        updatedPurchase.id
                    ]
                );


            if (
                result.affectedRows === 0
            ) {

                return {

                    success: false,

                    message:
                        "Purchase not found."

                };

            }


            return {

                success: true,

                message:
                    "Purchase updated successfully."

            };


        } catch (error) {

            console.error(
                "Error updating purchase:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to update purchase."

            };

        }

    }
);


// DELETE PURCHASE
// DELETES PURCHASE RECORD ONLY
// DOES NOT UPDATE INVENTORY

ipcMain.handle(
    "delete-purchase",
    async function (
        event,
        id
    ) {

        let connection;

        try {

            connection =
                await db.getConnection();


            const [result] =
                await connection.query(
                    `DELETE FROM purchases
                     WHERE id = ?`,
                    [id]
                );


            if (
                result.affectedRows === 0
            ) {

                return {

                    success: false,

                    message:
                        "Purchase not found."

                };

            }


            return {

                success: true,

                message:
                    "Purchase deleted successfully."

            };


        } catch (error) {

            console.error(
                "Error deleting purchase:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to delete purchase."

            };

        } finally {

            if (connection) {

                connection.release();

            }

        }

    }
);

// ==========================================
// SUPPLIERS
// ==========================================

// GET SUPPLIERS

ipcMain.handle(
    "get-suppliers",
    async function () {

        try {

            const [suppliers] =
                await db.query(
                    `SELECT *
                     FROM suppliers
                     ORDER BY id DESC`
                );


            return {

                success: true,

                suppliers:
                    suppliers

            };

        } catch (error) {

            console.error(
                "Error getting suppliers:",
                error
            );


            return {

                success: false,

                suppliers: [],

                message:
                    "Unable to load suppliers."

            };

        }

    }
);


// ADD SUPPLIER

ipcMain.handle(
    "add-supplier",
    async function (
        event,
        supplier
    ) {

        try {

            if (!supplier) {

                return {

                    success: false,

                    message:
                        "Invalid supplier."

                };

            }


            const name =
                String(
                    supplier.name || ""
                ).trim();


            if (!name) {

                return {

                    success: false,

                    message:
                        "Supplier name is required."

                };

            }


            const [result] =
                await db.query(
                    `INSERT INTO suppliers
        (
            name,
            company,
            phone,
            email
        )
        VALUES (?, ?, ?, ?)`,
                    [
                        name,

                        supplier.company ||
                        "",

                        supplier.phone ||
                        "",

                        supplier.email ||
                        ""
                    ]
                );


            const newSupplier = {

                ...supplier,

                id:
                    result.insertId,

                name:
                    name

            };


            return {

                success: true,

                supplier:
                    newSupplier,

                message:
                    "Supplier added successfully."

            };


        } catch (error) {

            console.error(
                "Error adding supplier:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to save supplier."

            };

        }

    }
);


// UPDATE SUPPLIER

// UPDATE SUPPLIER

ipcMain.handle(
    "update-supplier",
    async function (
        event,
        updatedSupplier
    ) {

        try {

            if (
                !updatedSupplier ||
                !updatedSupplier.id
            ) {

                return {

                    success: false,

                    message:
                        "Invalid supplier."

                };

            }


            const name =
                String(
                    updatedSupplier.name || ""
                ).trim();


            if (!name) {

                return {

                    success: false,

                    message:
                        "Supplier name is required."

                };

            }


            const [result] =
                await db.query(
                    `UPDATE suppliers
                     SET
                        name = ?,
                        company = ?,
                        phone = ?,
                        email = ?
                     WHERE id = ?`,
                    [
                        name,

                        updatedSupplier.company ||
                        "",

                        updatedSupplier.phone ||
                        "",

                        updatedSupplier.email ||
                        "",

                        updatedSupplier.id
                    ]
                );


            if (
                result.affectedRows === 0
            ) {

                return {

                    success: false,

                    message:
                        "Supplier not found."

                };

            }


            return {

                success: true,

                message:
                    "Supplier updated successfully."

            };


        } catch (error) {

            console.error(
                "Error updating supplier:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to update supplier."

            };

        }

    }
);


// DELETE SUPPLIER

ipcMain.handle(
    "delete-supplier",
    async function (
        event,
        id
    ) {

        try {

            const [result] =
                await db.query(
                    `DELETE FROM suppliers
                     WHERE id = ?`,
                    [id]
                );


            if (
                result.affectedRows === 0
            ) {

                return {

                    success: false,

                    message:
                        "Supplier not found."

                };

            }


            return {

                success: true,

                message:
                    "Supplier deleted successfully."

            };


        } catch (error) {

            console.error(
                "Error deleting supplier:",
                error
            );


            return {

                success: false,

                message:
                    error.message ||
                    "Unable to delete supplier."

            };

        }

    }
);


// ==========================================
// START APPLICATION
// ==========================================

app.whenReady().then(
    function () {

        console.log(
            "PharmEx starting..."
        );


        console.log(
            "MySQL database connected."
        );


        createWindow();


        app.on(
            "activate",
            function () {

                if (
                    BrowserWindow
                        .getAllWindows()
                        .length === 0
                ) {

                    createWindow();

                }

            }
        );

    }
);


// ==========================================
// CLOSE APPLICATION
// ==========================================

app.on(
    "window-all-closed",
    function () {

        if (
            process.platform !==
            "darwin"
        ) {

            app.quit();

        }

    }
);