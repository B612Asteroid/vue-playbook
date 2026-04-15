<script setup>
import { ref } from "vue";
import { useForm } from "vee-validate";
import ExampleCard from "../../../components/ExampleCard.vue";
import { signupSchema } from "./schemas/signupSchema";
import { submitSignup } from "./api/fakeSubmitApi";

const shouldFail = ref(false);
const submitError = ref("");
const successMessage = ref("");

const points = [
  "폼 값과 검증 상태를 form context가 모아 관리한다.",
  "검증 규칙이 schema로 분리되어 UI 파일의 책임이 줄어든다.",
  "제출 상태와 에러 상태를 더 일관된 흐름으로 다룰 수 있다.",
];

const { defineField, errors, handleSubmit, isSubmitting } = useForm({
  validationSchema: signupSchema,
  initialValues: {
    email: "",
    password: "",
    confirmPassword: "",
    nickname: "",
  },
});

const [email] = defineField("email");
const [password] = defineField("password");
const [confirmPassword] = defineField("confirmPassword");
const [nickname] = defineField("nickname");

const onSubmit = handleSubmit(async (values) => {
  submitError.value = "";
  successMessage.value = "";

  try {
    const result = await submitSignup(values, {
      shouldFail: shouldFail.value,
    });

    successMessage.value = `${result.user.nickname} 가입 완료`;
  } catch (e) {
    submitError.value = e.message || "요청 실패";
  }
});
</script>

<template>
  <section class="example">
    <ExampleCard
      label="With vee-validate + zod"
      title="폼 상태와 검증 흐름을 구조화한 방식"
      summary="폼 전용 도구는 입력값만이 아니라 검증과 제출 상태까지 함께 다루도록 도와준다."
      :points="points"
      tone="good"
    />

    <div class="toolbar">
      <label>
        <input v-model="shouldFail" type="checkbox" />
        실패 응답으로 테스트
      </label>
    </div>

    <form class="form" @submit.prevent="onSubmit">
      <label>
        이메일
        <input v-model="email" type="email" />
        <span class="error">{{ errors.email }}</span>
      </label>

      <label>
        비밀번호
        <input v-model="password" type="password" />
        <span class="error">{{ errors.password }}</span>
      </label>

      <label>
        비밀번호 확인
        <input v-model="confirmPassword" type="password" />
        <span class="error">{{ errors.confirmPassword }}</span>
      </label>

      <label>
        닉네임
        <input v-model="nickname" type="text" />
        <span class="error">{{ errors.nickname }}</span>
      </label>

      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? "제출 중..." : "회원가입" }}
      </button>

      <p v-if="submitError" class="error">{{ submitError }}</p>
      <p v-if="successMessage" class="success">{{ successMessage }}</p>
    </form>
  </section>
</template>
