const fs = require("fs");
const path = require("path");


/* =========================================================
   DATA FOLDER
========================================================= */

const dataFolder = path.join(
    __dirname,
    "data"
);


/* =========================================================
   MAKE SURE DATA FOLDER EXISTS
========================================================= */

if (!fs.existsSync(dataFolder)) {

    fs.mkdirSync(
        dataFolder,
        {
            recursive: true
        }
    );

}


/* =========================================================
   FILE PATH
========================================================= */

function getFilePath(fileName) {

    return path.join(
        dataFolder,
        fileName
    );

}


/* =========================================================
   READ JSON
========================================================= */

function readData(fileName) {

    const filePath =
        getFilePath(fileName);


    try {

        if (
            !fs.existsSync(filePath)
        ) {

            fs.writeFileSync(
                filePath,
                "[]",
                "utf8"
            );

            return [];

        }


        const fileData =
            fs.readFileSync(
                filePath,
                "utf8"
            );


        if (
            !fileData.trim()
        ) {

            return [];

        }


        return JSON.parse(
            fileData
        );

    }
    catch (error) {

        console.error(
            "Error reading " +
            fileName +
            ":",
            error
        );


        return [];

    }

}


/* =========================================================
   SAVE JSON
========================================================= */

function saveData(
    fileName,
    data
) {

    const filePath =
        getFilePath(fileName);


    try {

        fs.writeFileSync(

            filePath,

            JSON.stringify(
                data,
                null,
                4
            ),

            "utf8"

        );


        return true;

    }
    catch (error) {

        console.error(
            "Error saving " +
            fileName +
            ":",
            error
        );


        return false;

    }

}


/* =========================================================
   GENERATE ID
========================================================= */

function generateId(data) {

    if (
        !Array.isArray(data) ||
        data.length === 0
    ) {

        return 1;

    }


    const ids =
        data
            .map(
                item =>
                    Number(item.id) || 0
            );


    return Math.max(
        ...ids
    ) + 1;

}


/* =========================================================
   EXPORT
========================================================= */

module.exports = {

    readData,

    saveData,

    generateId

};