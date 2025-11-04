<!-- eslint-disable no-irregular-whitespace -->
<template>
  <div class="candidates-table">
    <table class="table" ref="tableRef">
      <thead>
        <tr>
          <th v-for="field in fields" :key="field.key" :style="{ width: colWidths[field.key] }">
            <slot :name="`header-${field.key}`" :field="field">
              {{ field.label }}
            </slot>
            <div class="resizer" @mousedown.stop="onResizeStart($event, field.key)"></div>
          </th>
          <th class="sticky-col-right"></th>
        </tr>
      </thead>
      <tbody id="candidate-list-body">
        <tr v-for="(row, rowIndex) in rows" :key="rowIndex" class="table-row">
          <td v-for="field in fields" :key="field.key" :title="handleFormat(row[field.key], field.type || 'text')">
            <template v-if="field.type === 'custom'">
              <slot :name="field.key" :row="row" :field="field" :value="row[field.key]">
                {{ handleFormat(row[field.key], 'text') }}
              </slot>
            </template>
            <template v-else>
              {{ handleFormat(row[field.key], field.type || 'text') }}
            </template>
          </td>
          <td class="actions-cell sticky-col-right">
            <button @click="handleEdit(row)" class="edit-btn">Edit</button>
            <button @click="handleDelete(row)" class="delete-btn">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
// THÊM MỚI: import 'ref'
import { ref } from 'vue';
import { formatterNumber, fommaterDate, formatterText } from '@/utils/formatter';

//#region Props
const props = defineProps({
  fields: {
    type: Array,
    required: true,
    validator: (value) => {
      return value.every(field => {
        const validTypes = ['text', 'number', 'date', 'custom'];
        return field.key && field.label && validTypes.includes(field.type || 'text');
      });
    }
  },
  rows: {
    type: Array,
    required: true
  },
  colWidths: { // Nhận 'colWidths' từ cha
        type: Object,
        required: true
    }
});
console.log('BaseTable props:', props);
//#endregion

//#region Emits
const emit = defineEmits(['resize','edit', 'delete']);
//#endregion

const onResizeStart = (event, fieldKey) => {
    // ...và ngay lập tức 'bắn' (emit) sự kiện 'resize' lên cho component cha
    // Component cha sẽ bắt được sự kiện này và gọi hàm 'startResize' THẬT
    emit('resize', event, fieldKey);
}
// --- THÊM MỚI: Logic cho Resizable Columns ---
const tableRef = ref(null);


//#region Methods

/* Hàm định dạng kiểu dữ liệu (giữ nguyên) */
const handleFormat = (value, type) => {
  switch (type) {
    case 'number':
      return formatterNumber(value);
    case 'date':
      return fommaterDate(value);
    case 'text':
      return formatterText(value);
    default:
      return formatterText(value);
  }
};

/* Hàm xử lí sửa bản ghi (giữ nguyên) */
const handleEdit = (row) => {
  emit('edit', row);
};

/* Hàm xử lí xóa bản ghi (giữ nguyên) */
const handleDelete = (row) => {
  emit('delete', row);
}
//#endregion
</script>

<style scoped>
.candidates-table {
  flex: 1 !important;
  overflow-y: auto;
  overflow-x: auto;
  /* Quan trọng: Phải có cuộn ngang */
  min-width: 0;
  min-height: 0;
}

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 8px;

  table-layout: fixed;
}

.table thead tr th {
  background-color: #f3f4f6;
  color: #374151;
  text-align: left;
  padding: 8px;
  font-weight: 600;
  border-right: 1px solid #f1e6e6;
  white-space: nowrap;
  position: sticky;
  top: 0;
  z-index: 10;
  height: 48px;
  /* Tăng z-index lên 10 */

  /* --- THÊM MỚI: Hỗ trợ ellipsis và resizer --- */
  overflow: hidden;
  text-overflow: ellipsis;
  user-select: none;
  /* Ngăn chọn văn bản khi kéo */
}

/* Style cho checkbox header */
.table thead th:first-child {
  width: 48px;
  text-align: center;
}

.table thead th:first-child input {
  cursor: pointer;
}

.table tbody tr {
  background-color: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  border-radius: 4px;
  transition: background-color 0.1s ease;
}

.table tbody tr:hover {
  background-color: #f9fafb;
}

.table td {
  padding: 8px;
  border: none;
  border-bottom: 1px solid #e5e7eb;
  vertical-align: middle;
  white-space: nowrap;

  /* --- THÊM MỚI: Xử lý văn bản quá dài --- */
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Bỏ border đáy cho ô cuối cùng của hàng cuối cùng */
.table tbody tr:last-child td {
  border-bottom: none;
}

/* Style cho checkbox body */
.table tbody td:first-child {
  text-align: center;
}

.table tbody td:first-child input {
  cursor: pointer;
}

.table tr.highlight {
  background-color: #fff7f7;
}

.candidate-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.avatar {
  width: 28px;
  min-width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #eee;
  color: #555;
  font-size: 12px;
  font-weight: 600;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
}

.name {
  font-weight: 500;
}

.tag {
  font-size: 11px;
  color: #10b981;
  margin-left: 5px;
}

/*rating star */
.rating .fas.fa-star {
  color: #f5b301;
  margin-right: 2px;
}

.rating .far.fa-star {
  color: #ccc;
  margin-right: 2px;
}

.candidates-table tr:hover .btn-edit {
  visibility: visible;
  opacity: 1;
}

/* --- THÊM MỚI: CSS cho Resizer --- */
.resizer {
  position: absolute;
  top: 0;
  right: 0;
  width: 5px;
  /* Vùng kéo */
  height: 100%;
  cursor: col-resize;
  background: transparent;
  z-index: 20;
  /* Phải cao hơn z-index của 'th' (10) */
}

.resizer:hover {
  background: #ddd;
  /* Hiển thị khi hover */
}

/* --- ĐIỀU CHỈNH: CSS cho Cột Sticky --- */

/* Rule cơ sở cho sticky column */
.sticky-col-right {
  position: sticky;
  right: 0;
  z-index: 1;
  /* z-index cơ sở cho 'td' */

  /* Đặt độ rộng cố định cho cột action */
  width: 120px;
  min-width: 120px;
}

/* 3a. Nền cho TIÊU ĐỀ (th) */
thead .sticky-col-right {
  background-color: #f7f9fc;
  /* Màu của bạn */
  z-index: 11;
  /* z-index của bạn (phải > 10) */
}

/* 3b. Nền cho CÁC DÒNG (td) MẶC ĐỊNH */
tbody tr td.sticky-col-right {
  background-color: #ffffff;
  /* Màu của bạn */
  /* z-index: 1 (lấy từ .sticky-col-right) */
}

/* 3d. Nền cho DÒNG KHI HOVER */
tbody tr:hover td.sticky-col-right {

  background-color: #f9fafb;
  /* ĐỔI: Dùng màu hover chung của hàng */
}

/* THÊM MỚI: Style cho nút (Giữ nguyên từ code cũ) */
.actions-cell {
  overflow: visible;
  white-space: nowrap;
}

.actions-cell .edit-btn,
.actions-cell .delete-btn {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  border: none;
  color: white;
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.15s ease-in-out;
}

.actions-cell .edit-btn {
  background-color: #4CAF50;
}

.actions-cell .delete-btn {
  background-color: #F44336;
}

.actions-cell .edit-btn:hover,
.actions-cell .delete-btn:hover {
  opacity: 0.9;
}
.table-row:hover .actions-cell .edit-btn,
.table-row:hover .actions-cell .delete-btn {
  visibility: visible;
  opacity: 1;
}
</style>