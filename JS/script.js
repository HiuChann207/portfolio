// Bật tắt thanh điều hướng
const nutMenu = document.getElementById("menu-dong-mo");
const navBar = document.getElementById("thanh-dieu-huong");
const header = document.getElementById("header");

function batTatMenu() {
    if (nutMenu.classList.contains("bat")) {
        nutMenu.classList.remove("bat");
        navBar.style.display = "none";
        header.style.display = "flex";
    } else {
        nutMenu.classList.add("bat");
        navBar.style.display = "flex";
        header.style.display = "grid";
    }
}
nutMenu.addEventListener("click", batTatMenu);

// Lọc dự án
const cacNutLoc = document.querySelectorAll("#du-an-ca-nhan .loc-du-an button");
const cacDuAn = document.querySelectorAll("#du-an-ca-nhan .card");

function capNhatNutDangChon(nutDuocBam) {
    for (let i = 0; i < cacNutLoc.length; i++) {
        cacNutLoc[i].classList.remove("dang-chon");
    }
    nutDuocBam.classList.add("dang-chon");
}
function locDuAnTheoNhom(nhomCanLoc) {
    for (let i = 0; i < cacDuAn.length; i++) {
        const nhomCuaDuAn = cacDuAn[i].getAttribute("data-nhom");

        if (nhomCanLoc === "tat-ca" || nhomCuaDuAn === nhomCanLoc) {
            cacDuAn[i].classList.remove("an");
        } else {
            cacDuAn[i].classList.add("an");
        }
    }
}
function khoiTaoBoLocDuAn() {
    for (let i = 0; i < cacNutLoc.length; i++) {
        cacNutLoc[i].addEventListener("click", function () {
            const nhom = this.getAttribute("data-nhom");
            capNhatNutDangChon(this);
            locDuAnTheoNhom(nhom);
        });
    }
}
khoiTaoBoLocDuAn();

// nút sáng tối
const nutSangToi = document.getElementById("nut-sang-toi");
const bodyTrangWeb = document.getElementById("body");
function sangToi(){
    if(nutSangToi.classList.contains("bat")){
        nutSangToi.classList.remove("bat");
        bodyTrangWeb.classList.remove("dark-mode");
    }
    else{
        nutSangToi.classList.add("bat");
        bodyTrangWeb.classList.add("dark-mode");
    }
}
nutSangToi.addEventListener("click", sangToi);