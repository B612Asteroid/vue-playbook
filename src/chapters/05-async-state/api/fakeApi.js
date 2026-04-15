export const fetchUsers = ({ shouldFail = false } = {}) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("사용자 목록을 불러오지 못했습니다."));
        return;
      }

      resolve([
        { id: 1, name: "Anna", team: "Frontend" },
        { id: 2, name: "Brian", team: "Backend" },
        { id: 3, name: "Chris", team: "Platform" },
      ]);
    }, 700);
  });
};
