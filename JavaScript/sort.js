const createSortArr = (data) => {
    let sortArr = [];
    const sortSelects = data.getElementsByTagName('select');

    for (const item of sortSelects) {
        const keySort = item.value;
        if (keySort == 0) {
            break;
        }
        const desc = document.getElementById(item.id + 'Desc').checked;
        
        sortArr.push({
            column: keySort - 1,
            direction: desc
        });
    }
    return sortArr;
};

const sortTable = (idTable, formData) => {
    const sortArr = createSortArr(formData);
    if (sortArr.length === 0) {
        clearTable(idTable);
        createTable(buildings, idTable); 
        return; 
    }

    let table = document.getElementById(idTable);
    
    let rowData = Array.from(table.rows);

    const headerRow = rowData.shift();

    rowData.sort((first, second) => {
        for (let { column, direction } of sortArr) {
            const firstCell = first.cells[column].innerHTML;
            const secondCell = second.cells[column].innerHTML;

            let comparison;
            //1 пункт
            if (column === 4 || column === 5) {
                // Числовое сравнение
                const num1 = parseFloat(firstCell);
                const num2 = parseFloat(secondCell);

                if (num1 < num2) comparison = -1;
                else if (num1 > num2) comparison = 1;
                else comparison = 0;
            } else {
                comparison = firstCell.localeCompare(secondCell, 'ru');
            }

            if (comparison !== 0) {
                return direction ? -comparison : comparison;
            }
        }
        return 0;
    });

    table.append(headerRow);

    let tbody = document.createElement('tbody');
    rowData.forEach(item => {
        tbody.append(item);
    });
    table.append(tbody);
};