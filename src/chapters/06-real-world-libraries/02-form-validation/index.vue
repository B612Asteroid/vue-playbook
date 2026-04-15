<script setup>
import WithoutLibrary from "./WithoutLibrary.vue";
import WithLibrary from "./WithLibrary.vue";

const lessons = [
  "폼은 단순 입력값이 아니라 검증과 제출 상태를 함께 가진다.",
  "필드가 늘어날수록 직접 관리하는 비용이 빠르게 커진다.",
  "폼 라이브러리는 입력 상태와 검증 흐름을 구조화하는 데 도움을 준다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">02</p>
      <h1>폼 상태와 검증</h1>
      <p class="chapter__summary">
        폼은 값을 모으는 화면이 아니라 입력, 검증, 제출이 함께 움직이는 상태
        흐름이다.
      </p>
    </header>

    <section class="chapter__section">
      <h2>이 장에서 보고 싶은 것</h2>
      <ul>
        <li v-for="lesson in lessons" :key="lesson">
          {{ lesson }}
        </li>
      </ul>
    </section>

    <section class="chapter__section">
      <h2>1. Without Library</h2>
      <p class="chapter__bridge">
        작은 폼은 직접 관리할 수 있지만, 필드와 검증이 늘어날수록 상태가 빠르게
        복잡해진다.
      </p>
      <WithoutLibrary />
    </section>

    <section class="chapter__section">
      <h2>2. With vee-validate + zod</h2>
      <p class="chapter__bridge">
        폼 전용 도구를 사용하면 입력 상태와 검증 흐름을 더 구조적으로 다룰 수
        있다.
      </p>
      <WithLibrary />
    </section>
  </section>
</template>
