const filterVipUsers = (users, vipUserIdsSet) => {
  //const vipUserObjects = [];

  const vipUserObjects = users.filter((name) => name.id = vipUserIdsSet)

  // for (let i = 0; i < users.length; i++) {
  //   const user = users[i];
  //   if (vipUserIdsSet.has(user.id)) {
  //     vipUserObjects.push(user);
  //   }
  // }

  return vipUserObjects;
};

const multiplicativeAverage = (nums) => {
  let product = 1;

  const sum = Array.reduce((acc, curr) => acc + curr, product,)

  // for (let i = 0; i < nums.length; i++) {
  //   const num = nums[i];
  //   product *= num;
  // }

  return sum / nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
