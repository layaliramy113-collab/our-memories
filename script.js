const pages = document.querySelectorAll(".page");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentPage = 0;

// ترتيب الصفحات
pages.forEach((page, index) => {
    page.style.zIndex = pages.length - index;
});

// تحديث الأزرار
function updateButtons() {
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === pages.length;
}

// الصفحة التالية
nextBtn.addEventListener("click", function () {

    if (currentPage < pages.length) {

        pages[currentPage].classList.add("flipped");

        pages[currentPage].style.zIndex = currentPage;

        currentPage++;

        updateButtons();
    }

});

// الصفحة السابقة
prevBtn.addEventListener("click", function () {

    if (currentPage > 0) {

        currentPage--;

        pages[currentPage].classList.remove("flipped");

        pages[currentPage].style.zIndex =
            pages.length - currentPage;

        updateButtons();
    }

});

// تشغيل أول مرة
updateButtons();