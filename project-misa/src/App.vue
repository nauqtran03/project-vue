

<template>
  <div class="container d-flex flex-direction-column w-100">
    <!-- Header -->
    <TheHeader></TheHeader>

    <!-- Content -->

    <div class="content d-flex flex-direction-row flex1">
      <!-- Sidebar content -->
      <TheSidebar/>
      <!-- Main content  -->
      <CandidateList/>
      
    </div>
  </div>
</template>
<script setup>
import TheHeader from './components/layout/TheHeader.vue';
import TheSidebar from './components/layout/TheSidebar.vue';
import CandidateList from './views/candidate/CandidateList.vue';
</script>
<style>
@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css");
</style>

