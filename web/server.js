const express = require("express");
const db = require("../db");

const app = express();

const PORT = 3000;


/* =========================================================
   WEB FOLDER
========================================================= */

app.use(
    express.static(
        __dirname
    )
);


/* =========================================================
   MEDICINES API
========================================================= */

app.get(
    "/api/medicines",
    async function (
        req,
        res
    ) {

        try {

            const [medicines] =
                await db.query(
                    `SELECT
                        id,
                        name,
                        category,
                        batch_no AS batchNumber,
                        quantity,
                        price,
                        purchase_price AS purchasePrice,
                        low_stock AS lowStockLimit,
                        expiry_date AS expiryDate
                     FROM medicines
                     ORDER BY name ASC`
                );


            res.json(
                medicines
            );

        }

        catch (error) {

            console.error(
                "Error loading medicines:",
                error
            );


            res.status(500).json({

                error:
                    "Unable to load medicines."

            });

        }

    }
);


/* =========================================================
   START SERVER
========================================================= */

app.listen(
    PORT,
    function () {

        console.log(
            `PharmEx Web Server running at http://localhost:${PORT}`
        );

    }
);