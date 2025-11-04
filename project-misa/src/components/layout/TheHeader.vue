<template>
    <!-- Header -->
    <div class="header w-100 d-flex justify-content-space-between align-items-center">
        <!-- Header left -->
        <div class="header-left d-flex align-items-center">
            <!-- Icon tùy chọn -->
            <i class="icon-application"></i>
            <!-- Icon logo -->
            <i class="icon-logo"></i>
            <p class="bold">Tuyển dụng</p>
            <!-- Header searchbar -->
            <div class="searchbar d-flex align-items-center">
                <MsInput v-model="searchKeyword" placeholder="Tìm kiếm tin tuyển dụng, ứng viên, nhân tài ..."
                    style="margin-bottom: 0">
                    <template #prepend>
                        <i class="icon-lookup"></i>
                    </template>
                </MsInput>
            </div>

        </div>
        <!-- Header right -->
        <div class="header-right d-flex align-items-center">
            <!-- Link tới website tuyển dụng -->
            <a class="d-flex align-items-center none-text-decoration" href="">
                <i class="icon-web-mouse"></i>
                Website tuyển dụng
            </a>
            <!-- Icon right -->
            <button class="btn-menu icon-speaker"></button>
            <button class="btn-menu icon-store"></button>
            <button class="btn-menu icon-mess"></button>
            <button class="btn-menu icon-notification"></button>
            <button class="btn-menu icon-more"></button>
            <button class="btn-menu icon-knowledge"></button>
            <button class="btn-menu user">
                <img class="rounding" src="" alt="">
            </button>
        </div>
    </div>
</template>
<script setup>
import MsInput from '../common/ms-input/MsInput.vue';
</script>