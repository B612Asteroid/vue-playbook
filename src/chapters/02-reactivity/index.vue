<script setup>
import BadCase from "./BadCase.vue";
import GoodCase from "./GoodCase.vue";
import WatchGoodCase from "./WatchGoodCase.vue";

const lessons = [
  "계산 가능한 값은 별도 상태로 저장하지 않는다.",
  "computed는 템플릿 편의 기능이 아니라 파생 상태 선언이다.",
  "watch는 값 계산이 아니라 부작용 연결에 사용한다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">02</p>
      <h1>반응성과 상태의 경계</h1>
      <p class="chapter__summary">
        모든 값을 상태로 저장하기 시작하면, 반응성은 편의가 아니라 복잡도가
        된다.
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
      <h2>계산 가능한 값은 저장하지 않는다</h2>
      <p class="chapter__bridge">
        아래 예제는 같은 상품 필터링 화면을 서로 다른 반응성 구조로 구현한
        것이다. 핵심은 값이 변하느냐가 아니라, 어떤 값을 저장하고 어떤 값을
        계산하는가에 있다.
      </p>

      <BadCase />
    </section>

    <section class="chapter__section">
      <GoodCase />
    </section>

    <section class="chapter__section">
      <h2>watch가 필요한 순간</h2>
      <p class="chapter__bridge">
        하지만 watch가 항상 나쁜 것은 아니다. 값의 계산이 아니라, 입력 변화에
        따라 외부 동작이나 비동기 흐름을 연결해야 할 때는 watch가 적절하다.
      </p>

      <WatchGoodCase />
    </section>
  </section>
</template>
