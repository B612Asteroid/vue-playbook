<script setup>
import { reactive, ref } from "vue";
import ExampleCard from "../../../components/ExampleCard.vue";
import { submitSignup } from "./api/fakeSubmitApi";

const form = reactive({
  email: "",
  password: "",
  confirmPassword: "",
  nickname: "",
});

const errors = reactive({
  email: "",
  password: "",
  confirmPassword: "",
  nickname: "",
  submit: "",
});

const isSubmitting = ref(false);
const shouldFail = ref(false);
const successMessage = ref("");

const points = [
  "필드 값, 에러 문자열, 제출 상태를 컴포넌트가 직접 관리한다.",
  "검증 규칙이 늘어날수록 로직이 UI 파일 안에서 빠르게 비대해진다.",
  "폼이 커질수록 touched, dirty, submit 상태까지 직접 관리해야 한다.",
];

const resetErrors = () => {
  errors.email = "";
  errors.password = "";
  errors.confirmPassword = "";
  errors.nickname = "";
  errors.submit = "";
  successMessage.value = "";
};

const validate = () => {
  resetErrors();

  if (!form.email.trim()) {
    errors.email = "이메일을 입력해야 한다.";
  } else if (!form.email.includes("@")) {
    errors.email = "올바른 이메일 형식이 아니다.";
  }

  if (form.password.length < 8) {
    errors.password = "비밀번호는 8자 이상이어야 한다.";
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = "비밀번호 확인이 필요하다.";
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = "비밀번호가 일치하지 않는다.";
  }

  if (form.nickname.trim().length < 2) {
    errors.nickname = "닉네임은 2자 이상이어야 한다.";
  }

  return (
    !errors.email &&
    !errors.password &&
    !errors.confirmPassword &&
    !errors.nickname
  );
};

const handleSubmit = async () => {
  if (!validate()) {
    return;
  }

  isSubmitting.value = true;
  errors.submit = "";
  successMessage.value = "";

  try {
    const result = await submitSignup(form, {
      shouldFail: shouldFail.value,
    });

    successMessage.value = `${result.user.nickname} 가입 완료`;
  } catch (e) {
    errors.submit = e.message || "요청 실패";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <section class="example">
    <ExampleCard
      label="Without Library"
      title="폼 상태를 컴포넌트가 직접 떠안는 구조"
      summary="작은 폼에서는 가능하지만, 필드가 늘어날수록 값과 에러와 제출 흐름이 한 파일에 몰린다."
      :points="points"
      tone="bad"
    />

    <div class="toolbar">
      <label>
        <input v-model="shouldFail" type="checkbox" />
        실패 응답으로 테스트
      </label>
    </div>

    <form class="form" @submit.prevent="handleSubmit">
      <label>
        이메일
        <input v-model="form.email" type="email" />
        <span class="error">{{ errors.email }}</span>
      </label>

      <label>
        비밀번호
        <input v-model="form.password" type="password" />
        <span class="error">{{ errors.password }}</span>
      </label>

      <label>
        비밀번호 확인
        <input v-model="form.confirmPassword" type="password" />
        <span class="error">{{ errors.confirmPassword }}</span>
      </label>

      <label>
        닉네임
        <input v-model="form.nickname" type="text" />
        <span class="error">{{ errors.nickname }}</span>
      </label>

      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? "제출 중..." : "회원가입" }}
      </button>

      <p v-if="errors.submit" class="error">{{ errors.submit }}</p>
      <p v-if="successMessage" class="success">{{ successMessage }}</p>
    </form>
  </section>
</template>
