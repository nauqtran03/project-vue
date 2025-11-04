<template>
  <div class="base-selectbox-wrapper" :class="{ 'has-error': !!error, 'is-disabled': disabled }">
    
    <label v-if="label" :for="inputId" class="base-label">
      {{ label }}
    </label>

    <DxSelectBox
      :id="inputId"
      :data-source="options"
      :value="modelValue"
      :display-expr="displayExpr"
      :value-expr="valueExpr"
      :search-enabled="searchEnabled"
      :placeholder="placeholder"
      :accept-custom-value="allowCustom"
      :disabled="disabled"
      :input-attr="{ ...inputAttr, 'aria-label': label || placeholder }"
      
      v-bind="$attrs" 
      
      @value-changed="onValueChanged"
      @custom-item-creating="onCustomItemCreating"
    />

    <div v-if="error" class="error-message">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { DxSelectBox } from 'devextreme-vue/select-box';

// Cần thiết để v-bind="$attrs" hoạt động chính xác
defineOptions({
  inheritAttrs: false
});

const props = defineProps({
  // --- v-model (giá trị được chọn) ---
  modelValue: {
    type: [String, Number, null],
    default: null
  },

  // --- Dữ liệu (options) ---
  options: {
    type: [Array, Object], // Hỗ trợ Array hoặc DataSource
    default: () => []
  },
  // Key để hiển thị
  displayExpr: {
    type: String,
    default: 'text' // Mặc định là 'text'
  },
  // Key cho giá trị (v-model)
  valueExpr: {
    type: String,
    default: 'value' // Mặc định là 'value'
  },

  // --- Props cơ bản ---
  label: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },

  // --- Props tính năng của DxSelectBox ---
  searchEnabled: {
    type: Boolean,
    default: true
  },
  allowCustom: {
    type: Boolean,
    default: false
  },
  id: {
    type: String,
    default: null
  },
  inputAttr: {
    type: Object,
    default: () => ({})
  }
});

const emit = defineEmits([
  'update:modelValue',
  'customItemCreating' // "Bắn" sự kiện này ra ngoài cho component cha
]);

// 1. Xử lý v-model
const onValueChanged = (e) => {
  emit('update:modelValue', e.value);
};

// 2. "Bắn" sự kiện tạo custom item ra ngoài
// Component cha sẽ lắng nghe sự kiện này
const onCustomItemCreating = (e) => {
  emit('customItemCreating', e);
};

// 3. Tạo ID cho label
const inputId = computed(() => {
 return props.id || `base-input-${Math.random().toString(36).substring(2, 9)}`;
});

</script>

<style scoped>
.base-selectbox-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  /* TỐT: Không có margin-bottom */
}

.base-label {
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.error-message {
  margin-top: 6px;
  font-size: 13px;
  color: #e53935;
}

/* --- CSS cho DevExtreme --- */

/* THÊM: Chuẩn hóa chiều cao 41px */
.base-selectbox-wrapper :deep(.dx-texteditor) {
  height: 41px;
  border-radius: 4px;
  border: 1px solid #ccc;
}

/* THÊM: Xóa viền/box-shadow mặc định của DX khi focus */
.base-selectbox-wrapper :deep(.dx-texteditor.dx-state-focused) {
  border-color: #007bff !important;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.2) !important;
}
.base-selectbox-wrapper :deep(.dx-state-focused .dx-texteditor-container) {
  border: none !important; 
  box-shadow: none !important;
}

/* Tô đỏ viền khi có lỗi */
.base-selectbox-wrapper.has-error :deep(.dx-texteditor) {
  border-color: #e53935 !important;
}
.base-selectbox-wrapper.has-error.dx-state-focused :deep(.dx-texteditor) {
  box-shadow: 0 0 0 2px rgba(229, 57, 53, 0.2) !important;
}


.base-selectbox-wrapper.is-disabled {
  opacity: 0.6;
}
</style>