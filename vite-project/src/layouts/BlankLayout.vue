<template>
  <div class="blank">
    <router-view />
  </div>
</template>

<style scoped>
.blank {
  min-height: 100vh;
  display: flex;
  align-items: center;        /* 垂直居中 */
  justify-content: center;    /* 水平居中 */
  padding: 24px;
  background: #f6f7fb;        /* 可选：更像登录页的底色 */
}
</style>