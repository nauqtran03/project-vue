<template>
  <div v-if="visible " class="modal-backdrop" @click.self="handleClose">
    <div class="modal-container">
      <div class="modal-header">
        <h2>Thêm ứng viên</h2>
        <button @click="handleClose" class="modal-close-btn">&times;</button>
      </div>

      <div class="modal-body">
        <form class="form-grid">

          <div class="form-group col-span-2">
            <MsInput v-model="formModel.hoTen" placeholder="Nhập họ và tên">
              <template #label>Họ và tên <span class="required">*</span></template>
            </MsInput>
          </div>

          <div class="form-group">
            <MsDate v-model="formModel.ngaySinh" label="Ngày sinh" placeholder="dd/MM/yyyy" />
          </div>

          <div class="form-group ">
            <MsComboBox v-model="formModel.gioiTinh" label="Giới tính" :options="gioiTinhOptions"
              placeholder="Chọn giới tính" />
          </div>

          <div class="form-group d-flex col-span-2">
            <label for="khu-vuc-id">Khu vực</label>
            <div class="d-flex flex-direction-row">
              <MsComboBox v-model="formModel.khuVuc" :options="khuVucOptions" placeholder="Chọn giá trị" id="khu-vuc-id" />
              <MsButton variant="secondary"
                style="height: 41px; width: 41px; padding: 0; align-items: center; justify-content: center;  ">
                <i class="fa-solid fa-ellipsis"></i>
              </MsButton>
            </div>
          </div>

          <div class="form-group">
            <MsInput v-model="formModel.email" label="Email" placeholder="Nhập email" type="email" />
          </div>

          <div class="form-group ">
            <MsInput v-model="formModel.soDienThoai" label="Số điện thoại" placeholder="Nhập số điện thoại"
              type="tel" />
          </div>

          <div class="form-group col-span-2">
            <MsInput v-model="formModel.diaChi" label="Địa chỉ" placeholder="Nhập địa chỉ" />
          </div>

          <h3 class="form-section-title bold col-span-2">HỌC VẤN</h3>

          <div class="form-group col-span-2 d-flex flex-direction-column" style="gap: 16px; margin-bottom: 0;">
            <div class="d-flex flex-direction-row align-items-center" style="gap: 16px;">
              <div class="form-label-group w-150">
                <div class="icon-dot-immport"></div>
                <label id="trinh-do">Trình độ đào tạo</label>
              </div>
              <MsComboBox v-model="formModel.trinhDo" :options="khuVucOptions" placeholder="Nhập trình độ đào tạo" id="trinh-do"/>
            </div>
            <div class="d-flex flex-direction-row align-items-center" style="gap: 16px;">
              <div class="form-label-group w-150">
                <div class="icon-dot-immport"></div>
                <label id="noi-dao-tao">Nơi đào tạo</label>
              </div>
              <MsComboBox v-model="formModel.noiDaoTao" :options="khuVucOptions" placeholder="Nhập nơi đào tạo" id="noi-dao-tao"/>
            </div>
            <div class="d-flex flex-direction-row align-items-center" style="gap: 16px;">
              <div class="form-label-group w-150">
                <div class="icon-dot-immport"></div>
                <label id="chuyen-nganh">Chuyên ngành</label>
              </div>
              <MsComboBox v-model="formModel.chuyenNganh" :options="khuVucOptions" placeholder="Nhập chuyên ngành" id="chuyen-nganh"/>
            </div>
          </div>

          <hr class="col-span-2">
          <a class="add-link col-span-2">+ Thêm học vấn</a>

          <div class="form-group">
            <MsDate v-model="formModel.ngayUngTuyen">
              <template #label>
                Ngày ứng tuyển <span class="required">*</span>
              </template>
            </MsDate>
          </div>

          <div class="form-group padding-left">
            <MsComboBox v-model="formModel.nguonUngTuyen" label="Nguồn ứng tuyển" :options="nguonUngTuyenOptions"
              placeholder="Chọn nguồn ứng tuyển" />
          </div>

          <div class="form-group">
            <MsComboBox v-model="formModel.nhanSu" label="Nhân sự khai thác" :options="nhanSuOptions"
              placeholder="Chọn nhân sự khai thác" />
          </div>

          <div class="form-group padding-left">
            <MsComboBox v-model="formModel.congTacVien" label="Cộng tác viên" :options="congTacVienOptions"
              placeholder="Chọn cộng tác viên" />
          </div>
        </form>
      </div>

      <div class="modal-footer">
        <MsButton variant="danger" @click="handleClose">Hủy</MsButton>
        <MsButton variant="primary" @click="handleSave">Lưu</MsButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive,watch } from 'vue';
// Import tất cả base components
import MsButton from '@/components/common/ms-button/MsButton.vue';
import MsDate from '@/components/common/ms-date/MsDate.vue';
import MsComboBox from '@/components/common/ms-combobox/MsComboBox.vue';
import MsInput from '@/components/common/ms-input/MsInput.vue';


const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});

// Định nghĩa sự kiện 'close' sẽ bắn lên cho cha
const emit = defineEmits(['close','save']);


const handleClose = () => {
  emit('close');
};
// --- Dữ liệu cho Form ---
const createDefaultForm = () =>({
  hoTen: '',
  ngaySinh: null,
  gioiTinh: null,
  khuVuc: null,
  email: '',
  soDienThoai: '',
  diaChi: '',
  trinhDo: null,
  noiDaoTao: null,
  chuyenNganh: null,
  ngayUngTuyen: new Date(), // Mặc định là hôm nay
  nguonUngTuyen: null,
  nhanSu: null,
  congTacVien: null,
});
const formModel = reactive(createDefaultForm());

watch(() => props.visible, (newVal) => {
  // Khi `visible` chuyển sang `true` (tức là modal vừa mở)
  if (newVal) {
    // Reset form về trạng thái ban đầu
    Object.assign(formModel, createDefaultForm());
  }
});

const handleSave = () => {
  if(!formModel.hoTen || !formModel.ngayUngTuyen){
    alert("Vui lòng nhập đầy đủ thông tin bắt buộc");
    return;
  }
  const candidateData = { 
  CandidateID: Math.floor(Math.random() * 900000) + 100000,
  CandidateName: formModel.hoTen,
  Birthday: formModel.ngaySinh,
  Gender: formModel.gioiTinh,
  AreaName: formModel.khuVuc,
  Address: formModel.diaChi,
  Email: formModel.email,
  Mobile: formModel.soDienThoai,
  EducationDegreeName: formModel.trinhDo,
  EducationPlaceName: formModel.noiDaoTao,
  EducationMajorName: formModel.chuyenNganh,
  ApplyDate: formModel.ngayUngTuyen,
  ChannelName: formModel.nguonUngTuyen,
  AttractivePersonnel: formModel.nhanSu,
  PresenterName: formModel.congTacVien,

  AvatarColor: '#'+(Math.random()*0xFFFFFF<<0).toString(16).padStart(6,'0'),
    IsEmployee: 0,
    RecruitmentRoundName: 'Ứng tuyển', 
    Score: 0
};
emit('save', candidateData);
emit('close')
};


// --- Dữ liệu cho các SelectBox ---
// (Bạn phải dùng 'value' và 'text' vì BaseSelectBox của bạn
// đang dùng displayExpr="text" và valueExpr="value" làm mặc định)
const gioiTinhOptions = [
  { value: 1, text: 'Nam' },
  { value: 0, text: 'Nữ' },
  { value: 2, text: 'Khác' },
];

const khuVucOptions = [
  { value: 'Hà Nội', text: 'Hà Nội' },
  { value: 'Hồ Chí Minh', text: 'Hồ Chí Minh' },
  { value: 'Thanh Hóa', text: 'Thanh Hóa' },
  { value: 'Đà Nẵng', text: 'Đà Nẵng' },
  { value: 'Hải Phòng', text: 'Hải Phòng' },
];

const nguonUngTuyenOptions = [
  { value: 'Website', text: 'Website' },
  { value: 'GioiThieu', text: 'Giới thiệu' },
];

const nhanSuOptions = [
  { value: 'Dương Thị Thảo', text: 'Dương Thị Thảo' },
  { value: 'Nguyễn Lan Hương', text: 'Nguyễn Lan Hương' },
  { value: 'Đinh Nga', text: 'Đinh Nga' },
];

const congTacVienOptions = ref([]);

</script>

<style scoped>
/* CSS cho modal (bạn đã có) */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-container {
  background-color: white;
  border-radius: 8px;
  width: 550px;
  /* Tăng độ rộng cho form */
  max-width: 95%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}

.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #e0e0e0;
}

.modal-header h2 {
  margin: 0;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #e0e0e0;
}

.modal-close-btn {
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
}

/* CSS cho Form (từ code của bạn) */
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 24px;
  align-items: start;
  /* Bỏ gap dọc, chỉ giữ gap ngang */
}

/* Ghi đè margin-bottom mặc định của BaseInput/BaseSelectBox */
.form-group {
  margin-bottom: 8px;
}

.form-group.col-span-2 {
  grid-column: span 2;
}

.base-label {
  display: block;
  margin-bottom: 3px;
  font-size: 14px;
  font-weight: 500;
  color: #333;
}


/* CSS cho phần HỌC VẤN */
.form-section-title {
  grid-column: span 2;
  margin-top: 16px;
  margin-bottom: 16px;
}

.form-label-group {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  flex-shrink: 0;
}

.required {
  color: red;
}

.add-link {
  grid-column: span 2;
  margin-top: -8px;
  margin-bottom: 16px;
  color: #007bff;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

hr.col-span-2 {
  grid-column: span 2;
  border: none;
  border-top: 1px dashed #eee;
  margin: 8px 0;
}
</style>