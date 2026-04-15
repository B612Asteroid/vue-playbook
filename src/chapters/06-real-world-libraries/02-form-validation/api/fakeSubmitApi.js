export const submitSignup = (payload, { shouldFail = false } = {}) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("회원가입 요청에 실패했다."));
        return;
      }

      resolve({
        ok: true,
        user: {
          id: 1,
          email: payload.email,
          nickname: payload.nickname,
        },
      });
    }, 800);
  });
};
