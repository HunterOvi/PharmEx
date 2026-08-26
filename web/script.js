/* =========================================================
   PHARMEX CUSTOMER WEB APP
========================================================= */


/* =========================================================
   GET ELEMENTS
========================================================= */

const searchInput =
    document.getElementById("searchInput");

const medicineGrid =
    document.getElementById("medicineGrid");

const medicineCount =
    document.getElementById("medicineCount");


/* =========================================================
   MEDICINES
========================================================= */

let medicines = [];


/* =========================================================
   LOAD MEDICINES FROM SERVER
========================================================= */

async function loadMedicines() {

    try {

        const response =
            await fetch("/api/medicines");


        if (!response.ok) {

            throw new Error(
                "Unable to load medicines."
            );

        }


        medicines =
            await response.json();


        displayMedicines(
            medicines
        );

    }

    catch (error) {

        console.error(
            "Medicine loading error:",
            error
        );


        if (medicineGrid) {

            medicineGrid.innerHTML = `

                <div class="empty-message">

                    <div class="empty-icon">
                        ⚠️
                    </div>

                    <h3>
                        Unable to load medicines
                    </h3>

                    <p>
                        Please make sure the
                        PharmEx web server is running.
                    </p>

                </div>

            `;

        }


        if (medicineCount) {

            medicineCount.textContent =
                "0 medicines";

        }

    }

}


/* =========================================================
   DISPLAY MEDICINES
========================================================= */

function displayMedicines(
    medicineList
) {

    if (!medicineGrid) {
        return;
    }


    medicineGrid.innerHTML = "";


    if (medicineCount) {

        medicineCount.textContent =
            medicineList.length +
            (
                medicineList.length === 1
                    ? " medicine"
                    : " medicines"
            );

    }


    if (
        medicineList.length === 0
    ) {

        medicineGrid.innerHTML = `

            <div class="empty-message">

                <div class="empty-icon">
                    💊
                </div>

                <h3>
                    No medicines found
                </h3>

                <p>
                    No medicines are currently
                    available.
                </p>

            </div>

        `;

        return;

    }


    medicineList.forEach(
        function (medicine) {

            const quantity =
                Number(
                    medicine.quantity
                ) || 0;


            const available =
                quantity > 0;


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "medicine-card";


            card.innerHTML = `

                <h3>
                    ${
                        medicine.name ||
                        "Unknown Medicine"
                    }
                </h3>

                <p class="medicine-category">
                    ${
                        medicine.category ||
                        "Medicine"
                    }
                </p>

                <div class="medicine-stock">

                    <span>
                        Stock:
                        ${quantity}
                    </span>

                    ${
                        available

                        ?

                        `
                        <span
                            class="stock-available"
                        >
                            Available
                        </span>
                        `

                        :

                        `
                        <span
                            class="stock-unavailable"
                        >
                            Out of Stock
                        </span>
                        `
                    }

                </div>

            `;


            medicineGrid.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   SEARCH MEDICINES
========================================================= */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            const searchText =
                searchInput.value
                    .trim()
                    .toLowerCase();


            const filteredMedicines =
                medicines.filter(
                    function (medicine) {

                        const name =
                            String(
                                medicine.name ||
                                ""
                            ).toLowerCase();


                        return name.includes(
                            searchText
                        );

                    }
                );


            displayMedicines(
                filteredMedicines
            );

        }
    );

}


/* =========================================================
   START
========================================================= */

if (
    medicineGrid &&
    medicineCount
) {

    loadMedicines();

}