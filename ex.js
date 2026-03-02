let warriors = [
    { id: "w001", name: "Musashi", class: "Samurai", attack: 85, defense: 60 },
    { id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70 },
    { id: "W003", name: "Spartacus", class: "Gladiator", attack: 80, defense: 65 },
    { id: "W004", name: "Lancelot", class: "Knight", attack: 75, defense: 85 },
    { id: "W005", name: "Leonidas", class: "Spartan", attack: 88, defense: 72 }
];

// case 1:
const displayWarriors = (warriors) => {
    console.log("Danh sách chiến binh hiện tại:", warriors);
}

// case 2:
const addWarrior = (warriors) => {

    let newId = prompt("Nhập id chiến binh:");
    if (warriors.some(warrior => warrior.id.toLowerCase().trim() === newId.toLowerCase().trim())) {
        alert("ID đã tồn tại trong guild.")
        return;
    } else if (newId == "") {
        alert("Id không hợp lệ.");
        return;
    }

    let newName = prompt("Nhập tên chiến binh:");
    if (warriors.some(warrior => warrior.name.toLowerCase().trim() === newName.toLowerCase().trim())) {
        alert("Tên chiến binh đã có trong guild.")
        return;
    } else if (newName == "") {
        alert("Tên không hợp lệ.");
        return;
    }

    let newAttack = +prompt("Nhập chỉ số tấn công:");
    if (newAttack < 1 || newAttack > 100) {
        alert("Chỉ số tấn công không hợp lệ.")
        return;
    } else if (newAttack == "") {
        alert("Chỉ số tấn công không hợp lệ.")
        return;
    }

    let newDefense = +prompt("Nhập chỉ số phòng thủ:");
    if (newDefense < 1 || newDefense > 100) {
        alert("Chỉ số phòng thủ không hợp lệ.")
        return;
    } else if (newDefense == "") {
        alert("Chỉ số phòng thủ không hợp lệ.");
        return;
    }

    let newClass = prompt("Nhập class của chiến binh:")
    const validClass = ['Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan'];
    if (!validClass.includes(newClass)) {
        alert("Class không hợp lệ, chỉ được nhập ('Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan')");
        return;
    } else if (newClass == "") {
        alert("Class không hợp lệ.");
        return;
    }

    const newWarrior = {
        id: newId.trim(),
        name: newName.trim(),
        class: newClass,
        attack: newAttack,
        defense: newDefense
    };

    warriors.push(newWarrior);
    console.log(`Đã thêm chiến binh: ${newWarrior.name} vào guild!`);
};

// case 3:
const deleteWarrior = (warriors) => {
    let nameNeedDelete = prompt("Nhập tên chiến binh cần xóa:");
    const foundWarrior = warriors.find((warrior) => {
        return warrior.name.toLowerCase().trim() === nameNeedDelete.toLowerCase().trim()
    });
    console.log(foundWarrior);
    if (!foundWarrior) {
        alert(`Chiến binh ${nameNeedDelete} không có trong guild.`);
        return;
    } else if (nameNeedDelete == "") {
        alert("Tên chiến binh không hợp lệ.");
        return;
    }
    const confirmed = +prompt(
        `
            Bạn có chắc muốn xóa chiến binh ${nameNeedDelete}? 
            Nhập 1 để đồng ý, 0 để hủy.
        `
        );
    if (confirmed === 1) {
        const index = warriors.findIndex((warrior) => {
            return warrior.name.toLowerCase().trim() === nameNeedDelete.toLowerCase().trim();
        });
        warriors.splice(index, 1);
        alert(`Đã xóa chiến binh ${nameNeedDelete} thành công!`);
    } else if (confirmed === 0) {
        alert("Đã hủy thao tác xóa.");
    } else {
        alert("Lựa chọn không hợp lệ. Đã hủy thao tác xóa.");
    }
};

// case 4
const updateWarrior = (warriors) => {
    let nameNeedUpdate = prompt("Nhập tên chiến binh cần cập nhật:");
    const foundWarrior = warriors.find((warrior) => {
        return warrior.name.toLowerCase().trim() === nameNeedUpdate.toLowerCase().trim();
    });

    if (!foundWarrior) {
        alert(`Chiến binh ${nameNeedUpdate} không có trong guild!`);
        return;
    }

    let newAttack = +prompt("Nhập chỉ số tấn công mới:");
    if (newAttack < 1 || newAttack > 100) {
        alert("Chỉ số tấn công không hợp lệ.")
        return;
    } else if (newAttack == "") {
        alert("Chỉ số tấn công không hợp lệ.")
        return;
    }

    let newDefense = +prompt("Nhập chỉ số phòng thủ mới:");
    if (newDefense < 1 || newDefense > 100) {
        alert("Chỉ số phòng thủ không hợp lệ.")
        return;
    } else if (newDefense == "") {
        alert("Chỉ số phòng thủ không hợp lệ.");
        return;
    }

    const warriorNeedUpdate = warriors.find((warrior) => {
        return warrior.name.toLowerCase().trim() === nameNeedUpdate.toLowerCase().trim();
    });
    warriorNeedUpdate.attack = newAttack;
    warriorNeedUpdate.defense = newDefense;

    console.log(`Đã cập nhật chiến binh: ${nameNeedUpdate}`);
};

// case 5
const searchWarrior = (warriors) => {
    let searchType = prompt(
        `
            Bạn muốn tìm kiếm theo tên hay class? 
            Nhập 'name' để tìm theo tên. 
            Nhập 'class' để tìm theo class.
        `
    );
    if (searchType.toLowerCase().trim() === "name") {
        let nameNeedSearch = prompt("Nhập tên chiến binh cần tìm:");
        const foundWarriorByName = warriors.find((warrior) => {
            return warrior.name.toLowerCase().trim() === nameNeedSearch.toLowerCase().trim();
        });
        if (!foundWarriorByName) {
            alert(`Không tìm thấy chiến binh nào tên ${nameNeedSearch}.`);
            return;
        } else {
            alert(`Chiến binh: ${foundWarriorByName.name}, Class: ${foundWarriorByName.class}, Attack: ${foundWarriorByName.attack}, Defense: ${foundWarriorByName.defense}`);
        } 
    } else if (searchType.toLowerCase().trim() === "class") {
        let classNeedSearch = prompt("Nhập class chiến binh cần tìm:");
        const foundWarriorsByClass = warriors.filter((warrior) => {
            return warrior.class.toLowerCase().trim() === classNeedSearch.toLowerCase().trim();
        });

        const validClasses = ['Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan'];
        if (!foundWarriorsByClass) {
            alert(`Không tìm thấy chiến binh nào thuộc class ${classNeedSearch}.`);
            return;
        } else if (!validClasses.includes(classNeedSearch)) {
            alert("Class không hợp lệ, chỉ được nhập ('Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan')");
            return;
        } else {
            const warriorList = foundWarriorsByClass.map((warrior) => {
                return `Tên: ${warrior.name}, Attack: ${warrior.attack}, Defense: ${warrior.defense}`;
            });
            console.log(`Các chiến binh thuộc class ${classNeedSearch}: ${warriorList}`);
        }
    } else {
        alert("Lựa chọn tìm kiếm không hợp lệ. Vui lòng nhập 'name' hoặc 'class'.");
        return;
    }
}
// case 6
const totalPower = (warriors) => {
    const totalAttack = warriors.reduce((total, warrior) => {
        return total + warrior.attack;
    }, 0);
    const totalDefense = warriors.reduce((total, warrior) => {
        return total + warrior.defense;
    }, 0);
    console.log(`Tổng sức mạnh guild hiện tại: Tổng attack: ${totalAttack} | Tổng defense: ${totalDefense}`);
}

// case 7
const sortByAttack = (warriors) => {
    const decreasingSorted = [...warriors].sort((a, b) => {
        return a.attack - b.attack;
    });
    const increasingSorted = [...warriors].sort((a, b) => {
        return b.attack - a.attack;
    });
    console.log("Danh sách chiến binh đã được sắp xếp theo chỉ số tấn công tăng dần:", decreasingSorted);
    console.log("Danh sách chiến binh đã được sắp xếp theo chỉ số tấn công giảm dần:", increasingSorted);
}

// case 8

// case 9

let choice;
do {
    choice = +prompt(
        `
            ===========================================
            ANCIENT WARRIORS GUILD - QUAN LÝ GUILD
            ===========================================
            1. Hiển thị danh sách chiến binh hiện tại
            2. Thêm chiến binh mới
            3. Xóa chiến binh
            4. Cập nhật thông tin chiến binh
            5. Tìm kiếm chiến binh (theo tên hoac class)
            6. Tính tổng sức mạnh guild (attack + defense)
            7. Sắp xếp danh sách theo attack
            8. Kiểm tra độ can bang guild theo class
            9. Mô phỏng trận chiến 1v1
            0. Thoát chương trình
            ==========================================
            Nhập lựa chọn của bạn (0-9):
        `
    )

    switch (choice) {
        case 1:
            displayWarriors(warriors);
            break;
        case 2:
            addWarrior(warriors)
            break;
        case 3:
            deleteWarrior(warriors);
            break;
        case 4:
            updateWarrior(warriors);
            break;
        case 5:
            searchWarrior(warriors)
            break;
        case 6:
            totalPower(warriors);
            break;
        case 7:
            sortByAttack(warriors);
            break;
        case 8:
            break;   
        case 9:
            break;
        case 0:
            console.log("Bạn đã thoát chương trình!");
            break;
        case null:
            console.log("Bạn đã thoát chương trình!");
            break;    
        default:
            break;
    }
} while (choice !== 0);