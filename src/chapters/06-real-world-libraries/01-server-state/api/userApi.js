export const fetchUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Anna" },
        { id: 2, name: "Brian" },
        { id: 3, name: "Chris" },
      ]);
    }, 700);
  });
};
