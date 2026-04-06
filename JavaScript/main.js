    const createOption = (str,val) => {
        let item = document.createElement('option');
        item.text = str;
        item.value = val;
        return item;
    }

    const setSortSelect = (arr, sortSelector) =>{
        sortSelector.append(createOption('Нет', 0));

        arr.forEach((item, index) =>{
            sortSelector.append(createOption(item, index + 1));
        })
    }

    const setSortSelects = (data, dataForm) =>{
        const head = Object.keys(data);

        const allSelect = dataForm.getElementsByTagName('select');

        let isFirst = true;

        for(const item of allSelect) {
            setSortSelect(head, item)

            if (!isFirst){
                item.disabled = true;
            }
        isFirst = false;
        }
    }

    const changeNextSelect = (curSelect, nextSelectId) => {

    let nextSelect = document.getElementById(nextSelectId);

        nextSelect.disabled = false;

        nextSelect.innerHTML = curSelect.innerHTML;

        if (curSelect.value != 0) {
        nextSelect.remove(curSelect.value);
        } else {
        nextSelect.disabled = true;
        }
    }

document.addEventListener("DOMContentLoaded", function() {
    createTable(buildings, 'list');

    const clearButton = document.getElementById('clearTable');
    clearButton.addEventListener('click', () => {
        clearTable('list');
    });

    const searchButton = document.getElementById('searchButton');
    searchButton.addEventListener('click', function() {
        const form = document.getElementById('filter');
        filterTable(buildings, 'list', form);
    });

    const clearFilterBtn = document.getElementById('clearFilterbtn');
    clearFilterBtn.addEventListener('click', function() {
        const form = document.getElementById('filter');
        clearFilter('list', buildings, form);
    });

    const setForm = document.getElementById('sort');
    setSortSelects(buildings[0], setForm);

    const fieldsFirst = document.getElementById('fieldsFirst');
    fieldsFirst.addEventListener('change', function(){
        changeNextSelect(this, 'fieldsSecond')
    })

    const sortButton = document.getElementById('SortButton');
    sortButton.addEventListener('click', function() {
    const form = document.getElementById('sort');
    sortTable('list', form);

    const resetSortButton = document.getElementById('resetFilter');
    resetSortButton.addEventListener('click', function() {
        const sortForm = document.getElementById('sort');
        const filter = document.getElementById('filter');
        filter.reset();
        sortForm.reset();
        setSortSelects(buildings[0], sortForm);
        clearTable('list');
        createTable(buildings, 'list');
    });
    const searchButton = document.getElementById('searchButton');
    searchButton.addEventListener('click', function() {
        const filterForm = document.getElementById('filter');
        const sortForm = document.getElementById('sort');
        
        sortForm.reset();
        setSortSelects(buildings[0], sortForm);
    
        filterTable(buildings, 'list', filterForm);
    });

    const clearFilterBtn = document.getElementById('clearFilterbtn');
    clearFilterBtn.addEventListener('click', function() {
        const filterForm = document.getElementById('filter');
        const sortForm = document.getElementById('sort');
        
        sortForm.reset();
        setSortSelects(buildings[0], sortForm);
        
        clearFilter('list', buildings, filterForm);
    });
});
});