const correspond = {
    "Название": "structure",
    "Тип": "category",
    "Страна": "country",
    "Город": "city",
    "Год": ["yearFrom", "yearTo"],
    "Высота": ["heightFrom", "heightTo"]
};

const dataFilter = (dataForm) => {
    let dictFilter = {};
    for (const item of dataForm.elements) {
        let valInput = item.value;

        if (item.type === "text") {
            valInput = valInput.toLowerCase();
        }

        if (item.type === "number") {
            if (item.value === "") {
                if (item.id.includes("From")) {
                    valInput = -Infinity;
                } else if (item.id.includes("To")) {
                    valInput = +Infinity;
                }
            } else {
                valInput = +valInput;
            }
        }
        dictFilter[item.id] = valInput;
    }
    return dictFilter;
};

const filterTable = (data, idTable, dataForm) => {
    const datafilter = dataFilter(dataForm);

    let tableFilter = data.filter(item => {
        let result = true;

        Object.entries(item).map(([key, val]) => {
            if (typeof val === "string") {
                result &&= val.toLowerCase().includes(datafilter[correspond[key]]);
            }
            if (typeof val === "number") {
                const [fromId, toId] = correspond[key];
                const from = datafilter[fromId];
                const to = datafilter[toId];
                result &&= (val >= from) && (val <= to);
            }
        });
        return result;
    });

    clearTable(idTable);

    if (tableFilter.length === 0) {
        const header = Object.keys(data[0]);
        const headerRow = createHeaderRow(header);
        document.getElementById(idTable).append(headerRow);
    } else {
        createTable(tableFilter, idTable);
    }
};

const clearFilter = (idTable, data, dataForm) => {
    dataForm.reset();
    clearTable(idTable);
    createTable(data, idTable);
};