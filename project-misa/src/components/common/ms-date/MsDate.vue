<template>
  <div class="ms-date-wrapper">
    <!-- Label slot hoặc prop -->
    <label v-if="$slots.label || label" class="ms-date-label">
      <slot name="label">{{ label }}</slot>
    </label>
    
    <DxDateBox
      v-model="internalValue"
      :type="type"
      :display-format="displayFormat"
      :placeholder="placeholder"
      :disabled="disabled"
      :read-only="readOnly"
      :show-clear-button="showClearButton"
      :styling-mode="stylingMode"
      :width="width"
      :height="height"
      :min="min"
      :max="max"
      :class="{'is-invalid': error}"
      @value-changed="onValueChanged"
      @focus-in="onFocusIn"
      @focus-out="onFocusOut"
    >
      <DxCalendarOptions
        :first-day-of-week="firstDayOfWeek"
      />
    </DxDateBox>
    
    <!-- Error message -->
    <div v-if="error" class="ms-date-error">
      {{ error }}
    </div>
  </div>
</template>

<script>
import { DxDateBox } from 'devextreme-vue/date-box';
import { DxCalendarOptions } from 'devextreme-vue/date-box';

export default {
  name: 'MsDate',
  components: {
    DxDateBox,
    DxCalendarOptions
  },
  props: {
    // v-model
    modelValue: {
      type: [Date, String, Number],
      default: null
    },
    
    // Label
    label: {
      type: String,
      default: ''
    },
    
    // Type: date, datetime, time
    type: {
      type: String,
      default: 'date',
      validator: (value) => ['date', 'datetime', 'time'].includes(value)
    },
    
    // Display format
    displayFormat: {
      type: String,
      default: 'dd/MM/yyyy'
    },
    
    // Placeholder
    placeholder: {
      type: String,
      default: ''
    },
    
    // Disabled state
    disabled: {
      type: Boolean,
      default: false
    },
    
    // Read only
    readOnly: {
      type: Boolean,
      default: false
    },
    
    // Show clear button
    showClearButton: {
      type: Boolean,
      default: true
    },
    
    // Styling mode: outlined, filled, underlined
    stylingMode: {
      type: String,
      default: 'outlined',
      validator: (value) => ['outlined', 'filled', 'underlined'].includes(value)
    },
    
    // Width
    width: {
      type: [String, Number],
      default: '100%'
    },
    
    // Height
    height: {
      type: [String, Number],
      default: undefined
    },
    
    // Min date
    min: {
      type: [Date, String, Number],
      default: undefined
    },
    
    // Max date
    max: {
      type: [Date, String, Number],
      default: undefined
    },
    
    // First day of week (0 = Sunday, 1 = Monday)
    firstDayOfWeek: {
      type: Number,
      default: 1 // Monday
    },
    
    // Error message
    error: {
      type: String,
      default: ''
    }
  },
  
  emits: ['update:modelValue', 'change', 'focus', 'blur'],
  
  computed: {
    internalValue: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit('update:modelValue', value);
      }
    }
  },
  
  methods: {
    onValueChanged(e) {
      this.$emit('change', e.value);
    },
    
    onFocusIn(e) {
      this.$emit('focus', e);
    },
    
    onFocusOut(e) {
      this.$emit('blur', e);
    }
  }
};
</script>

<style scoped>
.ms-date-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  /* XÓA: gap: 6px; */
}

.ms-date-label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  line-height: 1.5;
  margin-bottom: 1px; /* THÊM: Khoảng cách label tới input */
}

.ms-date-label :deep(.required) {
  color: #e74c3c;
  margin-left: 2px;
}

.ms-date-error {
  font-size: 12px;
  color: #e74c3c;
  margin-top: 4px;
}

/* --- CSS cho DevExtreme --- */

/* THÊM: Chuẩn hóa chiều cao 41px */
.ms-date-wrapper :deep(.dx-texteditor) {
  height: 41px;
}

/* THÊM: Chuẩn hóa viền (do prop stylingMode="outlined" đã xử lý) */
/* Bạn đã set stylingMode="outlined", nên nó đã có viền. Tốt! */

/* THÊM: Chuẩn hóa focus state */
.ms-date-wrapper :deep(.dx-texteditor.dx-state-focused) {
  border-color: #007bff !important;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.2) !important;
}

/* Style cho invalid state (Code của bạn đã tốt, chỉ chỉnh lại) */
.ms-date-wrapper :deep(.dx-texteditor.is-invalid) {
  border-color: #e74c3c !important;
}

.ms-date-wrapper :deep(.dx-texteditor.is-invalid.dx-state-focused) {
  border-color: #e74c3c !important;
  box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.1) !important;
}
</style>