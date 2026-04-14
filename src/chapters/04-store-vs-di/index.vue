<script setup>
import PropVersion from "./PropVersion.vue";
import ProvideVersion from "./ProvideVersion.vue";
import StoreVersion from "./StoreVersion.vue";

const lessons = [
  "상태 공유 방식은 편의가 아니라 범위와 수명 기준으로 선택해야 한다.",
  "props는 가장 명시적이고, provide / inject는 트리 내부 공유에 적합하다.",
  "store는 전역 공유가 실제로 필요할 때만 사용해야 한다.",
];
</script>

<template>
  <section class="chapter">
    <header class="chapter__header">
      <p class="chapter__number">04</p>
      <h1>provide / inject vs store</h1>
      <p class="chapter__summary">
        공유가 필요하다고 해서 곧바로 전역 상태가 되는 것은 아니다. 중요한 것은
        이 상태가 어디까지, 얼마나 오래 공유되어야 하는가다.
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
      <h2>1. Prop Version</h2>
      <p class="chapter__bridge">
        구조가 단순하고 부모-자식 관계가 명확할 때는 props가 가장 직접적이다.
      </p>
      <PropVersion />
    </section>

    <section class="chapter__section">
      <h2>2. Provide Version</h2>
      <p class="chapter__bridge">
        같은 컴포넌트 트리 안에서만 공유해야 하는 상태라면 provide / inject가
        적절할 수 있다.
      </p>
      <ProvideVersion />
    </section>

    <section class="chapter__section">
      <h2>3. Store Version</h2>
      <p class="chapter__bridge">
        여러 위치에서 동시에 접근해야 하는 상태는 store가 더 자연스럽다.
      </p>
      <StoreVersion />
    </section>
  </section>
</template>
