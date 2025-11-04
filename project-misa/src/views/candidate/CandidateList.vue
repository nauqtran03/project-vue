<template>
    <div class="main-content h-100 flex1 ">
        <div class="content-header d-flex justify-content-space-between align-items-center">
            <p class="bold size20 font-weight">Ứng viên</p>

            <div class="action-buttons d-flex">
                <button @click="openPopup" type="button" id="openModalBtn" class="btn btn-primary">
                    <div class="icon-add"></div>
                    <span class="title-name pl-2">Thêm ứng viên</span>
                </button>
                <div class="more-insert-option d-flex align-items-center justify-content-center">
                    <div class="icon-down"></div>
                </div>
            </div>
        </div>

        <MsPopupCandidate :visible="isShowPopup" :candidateData="candidateToEdit" @close="closePopup"
            @save="handleSaveCandidate">
        </MsPopupCandidate>

        <div class="content-body d-flex flex-direction-column">
            <div class="filter-bar d-flex justify-content-flex-end align-items-center">
                <div class="search-filter d-flex align-items-center">
                    <i class="icon-lookup"></i>
                    <input id="search-input" class="w-100" type="text" placeholder="Tìm kiếm danh trong danh sách">
                </div>
                <div class="filter-options d-flex">
                    <button class="btn-normal d-flex margin-left-right-5"><i class="icon-filter"></i></button>
                    <button class="btn-normal d-flex margin-left-right-5"><i class="icon-export"></i></button>
                    <button class="btn-normal d-flex margin-left-right-5"><i class="icon-view"></i></button>
                    <button class="btn-normal d-flex margin-left-right-5"><i class="icon-settings"></i></button>
                </div>
            </div>

            <MsTableCandidate :candidates="candidates" @edit-candidate="handleOpenEditPopup"
                @delete-candidate="handleDeleteCandidate">
            </MsTableCandidate>

            <div class="pagination d-flex justify-content-space-between align-items-center ">
                <div class="pagination-info">
                    Tổng số: <span id="total-records">0</span> bản ghi
                </div>
                <div class="pagination-controls">
                    <span>Số bản ghi / trang</span>
                    <select id="records-per-page">
                        <option value="15">15</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                    </select>
                    <span id="record-range">1 - 0 bản ghi</span>
                    <button class="pagination-btn" id="prev-page"><i class="icon-left"></i></button>
                    <button class="pagination-btn" id="next-page"><i class="icon-right"></i></button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
// (Phần script của bạn đã chính xác, không cần sửa)
import { ref, watch, onMounted } from 'vue';
import MsPopupCandidate from './form/MsPopupCandidate.vue';
import MsTableCandidate from './form/MsTableCandidate.vue';
import { dataCandidates } from '@/services/fetchCandidates';

const isShowPopup = ref(false);
const candidates = ref([]);
const candidateToEdit = ref(null);

const STORAGE_KEY = 'danh_sach_ung_vien';

// Hàm load dữ liệu từ localStorage
const loadCandidates = () => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        return parsedData.map(candidate => {
            if (candidate.ngaySinh) candidate.ngaySinh = new Date(candidate.ngaySinh);
            if (candidate.ngayUngTuyen) candidate.ngayUngTuyen = new Date(candidate.ngayUngTuyen);
            // Sửa lại 1 chút: mock data dùng ApplyDate
            if (candidate.ApplyDate) candidate.ApplyDate = new Date(candidate.ApplyDate);
            if (candidate.Birthday) candidate.Birthday = new Date(candidate.Birthday);
            return candidate;
        });
    }
    return [];
};

// Hàm lưu dữ liệu vào localStorage
const saveCandidates = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

// Khởi tạo dữ liệu khi component được mount
onMounted(() => {
    candidates.value = loadCandidates();
    if (candidates.value.length === 0) {
        candidates.value = dataCandidates;
        saveCandidates(candidates.value);
    }
});

// Watch để lưu khi có thay đổi
watch(candidates, (newValue) => {
    saveCandidates(newValue);
}, { deep: true });

// Methods xử lý đóng mở popup
const openPopup = () => {
    candidateToEdit.value = null; // Luôn reset khi Thêm mới
    isShowPopup.value = true;
};

const closePopup = () => {
    isShowPopup.value = false;
    candidateToEdit.value = null;
};

// Xử lý lưu ứng viên mới
const handleSaveCandidate = (candidateData) => {
    const index = candidates.value.findIndex(c => c.CandidateID === candidateData.CandidateID);
    if (index !== -1) {
        candidates.value[index] = candidateData; // Sửa
    } else {
        candidates.value.unshift(candidateData); // Thêm
    }
};
const handleOpenEditPopup = (candidateRow) => {
    candidateToEdit.value = candidateRow;
    isShowPopup.value = true;
};
const handleDeleteCandidate = (candidateRow) => {
    if (confirm(`Bạn có chắc chắn muốn xóa ứng viên "${candidateRow.CandidateName}"?`)) {
        candidates.value = candidates.value.filter(
            c => c.CandidateID !== candidateRow.CandidateID
        );
    }
};
</script>