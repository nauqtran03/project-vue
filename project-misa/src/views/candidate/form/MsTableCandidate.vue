<template>
    <MsTable :fields="candidateFields" :rows="candidates" :col-widths="colWidths" @resize="startResize" @edit="handleEditCandidate" @delete="handleDeleteCandidate">
        <template #header-checkbox>
            <input type="checkbox" @change="handleSelectAll" />
        </template>

        <template #checkbox="{ row }">
            <input type="checkbox" v-model="selectedCandidates" :value="row.CandidateID" />
        </template>

        <template #RecruitmentRoundName="{ value }">
            <span :class="['status-badge', getStatusClass(value)]">
                {{ value || 'N/A' }}
            </span>
        </template>

        <template #CandidateName="{ row }">
            <div class="candidate-info">
                <div class="avatar" :style="{ backgroundColor: row.AvatarColor || '#ccc' }">
                    {{ getInitials(row.CandidateName) }}
                </div>
                <div class="name-status">
                    <div class="name">{{ row.CandidateName }}</div>
                    <div v-if="row.IsEmployee === 1" class="employee-status">
                        <span class="icon-tick" style="padding-right: 8px">✓</span>
                        <span style="color:#65c28d">Nhân viên</span>
                    </div>
                </div>
            </div>
        </template>
        <template #Score="{ value }">
            <span v-html="generateStar(value || 0)" class="rating"></span>
        </template>
    </MsTable>
</template>

<script setup>
import { ref, watch } from 'vue';
import MsTable from '@/components/common/ms-table/MsTable.vue';

// 2. CẬP NHẬT 'candidateFields' ĐỂ KHỚP VỚI DỮ LIỆU MỚI

const candidateFields = ref([
    { key: 'checkbox', label: '', type: 'custom',style: { 'width': '50px' } }, // Cột checkbox
    { key: 'CandidateName', label: 'Họ và tên', type: 'custom',style: { 'width': '232px' } },
    { key: 'Mobile', label: 'Số điện thoại',style: { 'width': '200px'}},
    { key: 'Email', label: 'Email',style: { 'width': '200px'} },
    { key: 'RecruitmentName', label: 'Chiến dịch tuyển dụng',style: { 'width': '200px'} },
    { key: 'JobPositionName', label: 'Vị trí tuyển dụng',style: { 'width': '200px'}  },
    { key: 'RecruitmentRoundName', label: 'Tình trạng tuyển dụng', type: 'custom' }, // Sẽ dùng custom slot
    { key: 'Score', label: 'Đánh giá', type: 'custom',style: { 'width': '150px'}  }, // Dùng custom slot (hoặc 'number')
    { key: 'ApplyDate', label: 'Ngày ứng tuyển', type: 'date',style: { 'width': '200px'} },
    { key: 'AreaName', label: 'Khu vực',style: { 'width': '200px'} },
    { key: 'Address', label: 'Địa chỉ',style: { 'width': '200px'} },
    { key: 'ChannelName', label: 'Nguồn ứng viên',style: { 'width': '200px'} },
    { key: 'EducationDegreeName', label: 'Trình độ đào tạo',style: { 'width': '200px'} },
    { key: 'EducationPlaceName', label: 'Nơi đào tạo',style: { 'width': '200px'} },
    { key: 'EducationMajorName', label: 'Chuyên ngành',style: { 'width': '200px'}},
    { key: 'WorkPlaceRecent', label: 'Nơi làm việc gần đây',style: { 'width': '200px'} },
    { key: 'AttractivePersonnel', label: 'Nhân sự khai thác',style: { 'width': '200px'} },
    { key: 'OrganizationUnitName', label: 'Đơn vị sử dụng',style: { 'width': '200px'} },
    { key: 'PresenterName', label: 'Người giới thiệu' ,style: { 'width': '200px'}},
]);

const props = defineProps({
 candidates: {
  type: Array,
  default: () => []
 }
});

// 2. HÀM HELPER ĐỂ KHỞI TẠO WIDTH
//    (Đây là phần bạn đang thiếu)
const initializeWidths = () => {
    const initialWidths = {};
    for (const field of candidateFields.value) {
        if (field.style && field.style.width) {
            initialWidths[field.key] = field.style.width;
        } else {
            initialWidths[field.key] = 'auto'; // Gán 'auto' cho các cột không có width
        }
    }
    return initialWidths;
};

// 3. KHỞI TẠO colWidths TỪ HÀM HELPER
//    (Đây là ref mà MsTable sẽ dùng)
const colWidths = ref(initializeWidths());

// 4. HÀM RESIZE (Bạn sẽ truyền hàm này vào MsTable)
const startResize = (event, fieldKey) => {
    event.preventDefault();
    const th = event.target.parentElement;
    const startWidth = th.offsetWidth;
    const startX = event.pageX;

    const handleMouseMove = (moveEvent) => {
        const deltaX = moveEvent.pageX - startX;
        const newWidth = startWidth + deltaX;
        if (newWidth > 50) { 
            colWidths.value[fieldKey] = `${newWidth}px`;
        }
    };

    const handleMouseUp = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
};

// 4. CẬP NHẬT LOGIC XỬ LÝ SỰ KIỆN
const selectedCandidates = ref([]); // Mảng chứa ID của các ứng viên được chọn

const handleSelectAll = (event) => {
    if (event.target.checked) {
        // Cập nhật để dùng 'CandidateID'
        selectedCandidates.value = props.candidates.map(c => c.CandidateID);
    } else {
        selectedCandidates.value = [];
    }
    console.log('Selected all:', selectedCandidates.value);
};

const emit = defineEmits(['edit-candidate', 'delete-candidate']);

const handleEditCandidate = (row) => {
    emit('edit-candidate', row);
};

const handleDeleteCandidate = (row) => {
    
    emit('delete-candidate', row);
};
// (Tùy chọn): Reset checkbox khi bảng thay đổi
watch(() => props.candidates, () => {
    selectedCandidates.value = [];
}, { deep: true });
// Hàm hỗ trợ cho slot 'RecruitmentRoundName' (Tình trạng)
// Cập nhật logic cho các giá trị mới: "Đã tuyển", "Offer", "Thi tuyển", ...
const getStatusClass = (status) => {
    const s = (status || '').toLowerCase();
    if (s.includes('đã tuyển')) return 'status-hired';
    if (s.includes('offer')) return 'status-offer';
    if (s.includes('thi tuyển')) return 'status-test';
    if (s.includes('ứng tuyển')) return 'status-apply';
    return 'status-default';
};

const generateStar = (score) => {
    let starsHTML = '';
    const maxStars = 5;
    const roundedScore = Math.round(score);
    for (let i = 1; i <= maxStars; i++) {
        starsHTML += `<i class="${i <= roundedScore ? 'fas' : 'far'} fa-star"></i>`;
    }
    return starsHTML;
}
//Hàm lấy chữ cái đầu và cuối của tên ---
const getInitials = (name) => {
    if (!name) return '??';
    const words = name.trim().split(' ').filter(Boolean);
    if (words.length === 0) return '??';
    if (words.length === 1) return words[0].substring(0, 2).toUpperCase();

    // Lấy chữ cái đầu của từ đầu tiên
    const firstNameInitial = words[0][0];
    // Lấy chữ cái đầu của từ cuối cùng
    const lastNameInitial = words[words.length - 1][0];

    return `${firstNameInitial}${lastNameInitial}`.toUpperCase();
};

</script>

<style scoped>
/* Thêm style cho status badge (ví dụ) */
.status-badge {
    padding: 0.25rem 0.6rem;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
}

.status-hired {
    background-color: #d4edda;
    color: #155724;
}

.status-offer {
    background-color: #d1ecf1;
    color: #0c5460;
}

.status-test {
    background-color: #fff3cd;
    color: #856404;
}

.status-apply {
    background-color: #e0f3ff;
    color: #007bff;
}

.status-default {
    background-color: #f8f9fa;
    color: #6c757d;
}
.rating .fas.fa-star {
 color: #f5b301;
 margin-right: 2px;
}

.rating .far.fa-star {
 color: #ccc;
 margin-right: 2px;
}

</style>