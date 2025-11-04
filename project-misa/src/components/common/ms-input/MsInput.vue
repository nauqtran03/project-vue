<template>
  <div class="base-input-wrapper" :class="{ 'has-error': error, 'is-disabled': disabled }">

    <label v-if="label || $slots.label" :for="inputId" class="base-label">
      <slot name="label">{{ label }}</slot>
    </label>

    <div class="input-field-group">

      <div v-if="$slots.prepend" class="input-icon-prepend">
        <slot name="prepend" />
      </div>

      <input :id="inputId" class="base-input" :type="type" :value="modelValue" :placeholder="placeholder"
        :disabled="disabled" :readonly="readonly" :name="name" v-bind="$attrs" @input="onInput"
        @blur="emit('blur', $event)" @focus="emit('focus', $event)" />

      <div v-if="$slots.append" class="input-icon-append">
        <slot name="append" />
      </div>
    </div>

    <div v-if="error" class="error-message">
      <slot name="error">{{ error }}</slot>
    </div>

  </div>
</template>
<script setup>
import { computed } from 'vue';
const props = defineProps({
  // Bắt buộc cho v-model
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text' // (text, password, email, number...)
  },
  placeholder: {
    type: String,
    default: ''
  },
  // Dùng để hiển thị trạng thái lỗi
  error: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean,
    default: false
  },
  // Dùng cho label 'for'
  id: {
    type: String,
    default: null
  },
  // Dùng cho form native
  name: {
    type: String,
    default: null
  }
});
// Đây là những sự kiện component con "bắn" lên cho cha
const emit = defineEmits([
  'update:modelValue', // Bắt buộc cho v-model
  'blur', // Khi người dùng click ra ngoài
  'focus' // Khi người dùng click vào
]);
// Hàm xử lý v-model
const onInput = (event) => {
  emit('update:modelValue', event.target.value);
};

// Tạo ID ngẫu nhiên nếu cha không truyền 'id'
// Rất quan trọng cho accessibility (để label 'for' hoạt động)
const inputId = computed(() => {
return props.id || `base-input-${Math.random().toString(36).substring(2, 9)}`;
});
</script>
<style scoped>
/* Bọc toàn bộ component */
.base-input-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  /* XÓA: margin-bottom: 16px; */
}

/* 1. Label */
.base-label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
   /* THÊM: Khoảng cách label tới input */
}

/* 2. Nhóm input (ô bọc input và icon) */
.input-field-group {
  display: flex;
  height: 41px; /* CHUẨN HÓA: Chiều cao 41px */
  align-items: center;
  border-radius: 4px;
  background-color: #fff; /* CHUẨN HÓA: Nền trắng */
  border: 1px solid #ccc; /* CHUẨN HÓA: Thêm viền */
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

/* 3. Input thật */
.base-input {
  flex: 1;
  width: 100%;
  padding: 12px;
  border: none;
  outline: none;
  background-color: transparent;
  font-size: 14px;
}

/* Icon (bên trái/phải) */
.input-icon-prepend,
.input-icon-append {
  display: flex;
  align-items: center;
  color: #888;
  padding: 8px;
}
.input-icon-prepend {
  border-right: 1px solid #eee;
}
.input-icon-append {
  border-left: 1px solid #eee;
}

/* 4. Thông báo lỗi */
.error-message {
  margin-top: 6px;
  font-size: 13px;
  color: #e53935;
}

/* === TRẠNG THÁI (STATES) === */

/* Khi input được focus */
.input-field-group:focus-within {
  
}

/* Khi có lỗi */
.base-input-wrapper.has-error .input-field-group {
  border-color: #e53935;
}
.base-input-wrapper.has-error .base-label {
  color: #e53935;
}

/* Khi bị vô hiệu hóa */
.base-input-wrapper.is-disabled .input-field-group {
  background-color: #f5f5f5;
  cursor: not-allowed;
}
.base-input-wrapper.is-disabled .base-input {
  cursor: not-allowed;
}
</style>